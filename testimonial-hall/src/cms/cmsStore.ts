import { useEffect, useState } from 'react';
import { getSupabaseClient, isSupabaseConfigured, supabaseAnonKey, supabaseUrl } from '../lib/supabase';
import { createInitialSnapshot, DEFAULT_PLAYER_CONFIG, DEFAULT_THEME_CONFIG } from './defaults';
import { extractVideoFrame, resizeImageToWebP, sanitizePlainText } from './imageUtils';
import type {
  AboutBlock,
  AdminUser,
  AuditLogEntry,
  CmsPage,
  CmsSection,
  CmsSnapshot,
  CmsTestimonial,
  ImageAsset,
  MessageItem,
  PackageItem,
  PlayerConfig,
  SiteSettings,
  SkillCategory,
  SkillItem,
  SocialLink,
  StatItem,
  ThemeConfig,
  VideoRecord,
  VideoReference,
  WistiaProject,
  WorkCategory,
  WorkItem,
} from './types';

const LS_KEY = 'ne_full_cms_demo_v4';
const LS_DEMO_AUTH_KEY = 'ne_testimonial_hall_demo_auth';
const CMS_EVENT = 'ne-full-cms-updated';

const ALLOWED_VIDEO_EXT = /\.(mp4|webm|mov)$/i;
const ALLOWED_VIDEO_MIME = new Set(['video/mp4', 'video/webm', 'video/quicktime', 'application/octet-stream']);
const MAX_VIDEO_BYTES = 200 * 1024 * 1024;

let cachedSnapshot: CmsSnapshot | null = null;
let bridgeAvailable: boolean | null = null;
const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('naveen-cms-sync') : null;

if (bc) {
  bc.onmessage = (ev) => {
    if (ev?.data?.type === 'snapshot-updated' && ev.data.snapshot) {
      cachedSnapshot = ev.data.snapshot;
      try {
        window.localStorage.setItem(LS_KEY, JSON.stringify(cachedSnapshot));
      } catch {
        // ignore storage quota
      }
      window.dispatchEvent(new CustomEvent(CMS_EVENT));
    }
  };
}

function notifyCmsUpdated(snap: CmsSnapshot) {
  cachedSnapshot = snap;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LS_KEY, JSON.stringify(snap));
    } catch {
      // ignore storage quota
    }
    window.dispatchEvent(new CustomEvent(CMS_EVENT));
  }
  try {
    bc?.postMessage({ type: 'snapshot-updated', snapshot: snap });
  } catch {
    // ignore clone issues
  }
}

export function subscribeCmsChanges(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => cb();
  window.addEventListener(CMS_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(CMS_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

async function readBridgeSnapshot(): Promise<CmsSnapshot | null> {
  if (typeof window === 'undefined' || !import.meta.env.DEV || bridgeAvailable === false) return null;
  try {
    const res = await fetch('/__cms_api/snapshot', { cache: 'no-store' });
    if (res.status === 200) {
      bridgeAvailable = true;
      return (await res.json()) as CmsSnapshot;
    }
    if (res.status === 204) {
      bridgeAvailable = true;
      return null;
    }
    if (res.status === 404) {
      bridgeAvailable = false;
    }
  } catch {
    // ignore network errors during static build
  }
  return null;
}

async function writeBridgeSnapshot(snap: CmsSnapshot): Promise<void> {
  if (typeof window === 'undefined' || bridgeAvailable === false) return;
  try {
    const res = await fetch('/__cms_api/snapshot', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(snap),
    });
    if (res.ok) bridgeAvailable = true;
    else if (res.status === 404) bridgeAvailable = false;
  } catch {
    // ignore
  }
}

function readLocalStorageSnapshot(): CmsSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CmsSnapshot;
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function mergeWithDefaults(partial: Partial<CmsSnapshot>): CmsSnapshot {
  const base = createInitialSnapshot();
  const baseVideoMap = new Map<string, VideoRecord>();
  for (const bv of base.videos) {
    baseVideoMap.set(bv.id, bv);
    const uid = toStableUuid(bv.id);
    if (uid) baseVideoMap.set(uid, bv);
  }
  const seenVideoIds = new Set<string>();
  const seenWistiaIds = new Set<string>();
  const mergedVideos = Array.isArray(partial.videos)
    ? [
        ...partial.videos.map((v) => {
          seenVideoIds.add(v.id);
          if (v.wistia_hashed_id && !v.wistia_hashed_id.startsWith('local_')) {
            seenWistiaIds.add(v.wistia_hashed_id);
          }
          const b = baseVideoMap.get(v.id);
          if (
            b &&
            b.wistia_hashed_id &&
            !b.wistia_hashed_id.startsWith('local_') &&
            (!v.wistia_hashed_id || v.wistia_hashed_id.startsWith('local_') || v.wistia_hashed_id.startsWith('demo_'))
          ) {
            seenWistiaIds.add(b.wistia_hashed_id);
            return { ...v, wistia_hashed_id: b.wistia_hashed_id, thumbnail_url: v.thumbnail_url || b.thumbnail_url };
          }
          return v;
        }),
        ...base.videos.filter(
          (bv) =>
            !seenVideoIds.has(bv.id) &&
            !seenVideoIds.has(toStableUuid(bv.id) || '') &&
            !(bv.wistia_hashed_id && seenWistiaIds.has(bv.wistia_hashed_id))
        ),
      ]
    : base.videos;
  const mergedTestimonials = Array.isArray(partial.testimonials)
    ? [
        ...partial.testimonials,
        ...base.testimonials.filter((bt) => {
          const btUuid = toStableUuid(bt.id);
          return !partial.testimonials!.some(
            (pt) =>
              pt.id === bt.id ||
              (btUuid && pt.id === btUuid) ||
              (bt.client_name &&
                pt.client_name?.trim().toLowerCase() === bt.client_name.trim().toLowerCase())
          );
        }),
      ]
    : base.testimonials;
  const mergedStats = Array.isArray(partial.stats)
    ? partial.stats.map((s) => {
        if (s.id === 'num-6' && /commercial projects/i.test(String(s.label || ''))) {
          return {
            ...s,
            value: 0,
            suffix: '',
            label: 'Gained Singapore Work Experience',
            icon_url: '/singapore-experience.png',
          };
        }
        if (
          (s.id === 'num-5' || s.sort_order === 4) &&
          Number(s.value) === 1 &&
          String(s.suffix || '').trim() === 'M+' &&
          /^viral views$/i.test(String(s.label || '').trim())
        ) {
          return {
            ...s,
            value: 8,
            suffix: 'M+',
            label: 'Viral Reel',
          };
        }
        return s;
      })
    : base.stats;

  const resolvedPages = Array.isArray(partial.pages) && partial.pages.length ? partial.pages : base.pages;
  const homePage = resolvedPages.find((p) => p.slug === 'home');
  const heroAllowed = partial.site_settings?.show_sections?.hero !== false;
  let mergedSections = Array.isArray(partial.sections) && partial.sections.length ? partial.sections : base.sections;
  if (homePage && heroAllowed) {
    const hasHomeHero = mergedSections.some(
      (s) => (s.page_id === homePage.id || s.page_id === 'page-home') && s.type === 'hero'
    );
    if (!hasHomeHero) {
      mergedSections = [
        {
          id: 'sec-home-hero',
          page_id: homePage.id,
          type: 'hero',
          eyebrow: '',
          title: '',
          subtitle: '',
          content: {},
          image_url: '',
          video_id: null,
          visible: true,
          sort_order: 0,
        },
        ...mergedSections,
      ];
    }
  }

  return {
    ...base,
    ...partial,
    videos: mergedVideos,
    testimonials: mergedTestimonials,
    stats: mergedStats,
    pages: resolvedPages,
    sections: mergedSections,
    site_settings: {
      ...base.site_settings,
      ...(partial.site_settings || {}),
      global_player_config: {
        ...DEFAULT_PLAYER_CONFIG,
        ...(partial.site_settings?.global_player_config || {}),
      },
      theme: {
        ...DEFAULT_THEME_CONFIG,
        ...(partial.site_settings?.theme || {}),
        bodyFont:
          !partial.site_settings?.theme?.bodyFont || partial.site_settings.theme.bodyFont === 'DM Sans'
            ? 'Montserrat'
            : partial.site_settings.theme.bodyFont,
      },
    },
  };
}

export function getCachedSnapshot(): CmsSnapshot {
  if (!cachedSnapshot) {
    cachedSnapshot = mergeWithDefaults(readLocalStorageSnapshot() || {});
  }
  return cachedSnapshot;
}

async function fetchSupabaseSnapshot(): Promise<CmsSnapshot> {
  const supabase = getSupabaseClient();
  if (!supabase) return getCachedSnapshot();

  const [
    videosR,
    imagesR,
    settingsR,
    skillCatsR,
    skillsR,
    workCatsR,
    worksR,
    packagesR,
    testimonialsR,
    aboutR,
    statsR,
    socialR,
    pagesR,
    sectionsR,
    messagesR,
    adminsR,
    auditR,
  ] = await Promise.all([
    supabase.from('videos').select('*').order('created_at', { ascending: false }),
    supabase.from('image_assets').select('*').order('created_at', { ascending: false }),
    supabase.from('site_settings').select('*').eq('id', 'main').maybeSingle(),
    supabase.from('skill_categories').select('*').order('sort_order', { ascending: true }),
    supabase.from('skills').select('*').order('sort_order', { ascending: true }),
    supabase.from('work_categories').select('*').order('sort_order', { ascending: true }),
    supabase.from('works').select('*').order('sort_order', { ascending: true }),
    supabase.from('packages').select('*').order('sort_order', { ascending: true }),
    supabase.from('testimonials').select('*').order('sort_order', { ascending: true }),
    supabase.from('about_blocks').select('*').order('sort_order', { ascending: true }),
    supabase.from('stats').select('*').order('sort_order', { ascending: true }),
    supabase.from('social_links').select('*').order('sort_order', { ascending: true }),
    supabase.from('pages').select('*').order('sort_order', { ascending: true }),
    supabase.from('sections').select('*').order('sort_order', { ascending: true }),
    supabase.from('messages').select('*').order('created_at', { ascending: false }),
    supabase.from('admins').select('*').order('created_at', { ascending: true }),
    supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(80),
  ]);

  const base = createInitialSnapshot();
  const resolvedPages = (pagesR.data as CmsPage[])?.length
    ? (pagesR.data as CmsPage[])
    : base.pages;
  const slugToPageId = new Map(resolvedPages.map((p) => [p.slug, p.id]));
  const remappedBaseSections = base.sections.map((sec) => {
    const slug = sec.page_id.replace(/^page-/, '');
    return {
      ...sec,
      page_id: slugToPageId.get(slug) || sec.page_id,
    };
  });

  return mergeWithDefaults({
    videos: (videosR.data as VideoRecord[])?.length ? (videosR.data as VideoRecord[]) : base.videos,
    image_assets: (imagesR.data as ImageAsset[])?.length
      ? (imagesR.data as ImageAsset[])
      : base.image_assets,
    site_settings: (settingsR.data as SiteSettings) || base.site_settings,
    skill_categories: (skillCatsR.data as SkillCategory[])?.length
      ? (skillCatsR.data as SkillCategory[])
      : base.skill_categories,
    skills: (skillsR.data as SkillItem[])?.length ? (skillsR.data as SkillItem[]) : base.skills,
    work_categories: (workCatsR.data as WorkCategory[])?.length
      ? (workCatsR.data as WorkCategory[])
      : base.work_categories,
    works: (worksR.data as WorkItem[])?.length ? (worksR.data as WorkItem[]) : base.works,
    packages: (packagesR.data as PackageItem[])?.length ? (packagesR.data as PackageItem[]) : base.packages,
    testimonials: (testimonialsR.data as CmsTestimonial[])?.length
      ? (testimonialsR.data as CmsTestimonial[])
      : base.testimonials,
    about_blocks: (aboutR.data as AboutBlock[])?.length ? (aboutR.data as AboutBlock[]) : base.about_blocks,
    stats: (statsR.data as StatItem[])?.length ? (statsR.data as StatItem[]) : base.stats,
    social_links: (socialR.data as SocialLink[])?.length ? (socialR.data as SocialLink[]) : base.social_links,
    pages: resolvedPages,
    sections: (sectionsR.data as CmsSection[])?.length
      ? (sectionsR.data as CmsSection[])
      : remappedBaseSections,
    messages: (messagesR.data as MessageItem[]) || [],
    admins: (adminsR.data as AdminUser[]) || base.admins,
    audit_logs: (auditR.data as AuditLogEntry[]) || [],
  });
}

export async function loadCmsSnapshot(): Promise<CmsSnapshot> {
  if (isSupabaseConfigured) {
    const snap = await fetchSupabaseSnapshot();
    notifyCmsUpdated(snap);
    return snap;
  }

  const fromBridge = await readBridgeSnapshot();
  if (fromBridge) {
    const merged = mergeWithDefaults(fromBridge);
    notifyCmsUpdated(merged);
    return merged;
  }

  const fromLs = readLocalStorageSnapshot();
  const initial = mergeWithDefaults(fromLs || {});
  await writeBridgeSnapshot(initial);
  notifyCmsUpdated(initial);
  return initial;
}

async function saveDemoSnapshot(next: CmsSnapshot): Promise<CmsSnapshot> {
  const merged = mergeWithDefaults(next);
  await writeBridgeSnapshot(merged);
  notifyCmsUpdated(merged);
  return merged;
}

let demoQueue: Promise<unknown> = Promise.resolve();
function withDemoWrite<T>(fn: () => Promise<T>): Promise<T> {
  const run = demoQueue.then(fn, fn);
  demoQueue = run.catch(() => {});
  return run;
}

function appendAudit(snap: CmsSnapshot, actor: string, action: string, entityType: string, entityId: string, summary: string): CmsSnapshot {
  const entry: AuditLogEntry = {
    id: `log-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    actor_email: actor || 'admin',
    action,
    entity_type: entityType,
    entity_id: entityId,
    summary,
    created_at: new Date().toISOString(),
  };
  return {
    ...snap,
    audit_logs: [entry, ...(snap.audit_logs || [])].slice(0, 120),
  };
}

export function useCmsSnapshot() {
  const [snapshot, setSnapshot] = useState<CmsSnapshot>(() => getCachedSnapshot());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    loadCmsSnapshot()
      .then((snap) => {
        if (active) setSnapshot(snap);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    const unsub = subscribeCmsChanges(() => {
      if (active) setSnapshot(getCachedSnapshot());
    });

    const supabase = getSupabaseClient();
    const channel = supabase
      ? supabase
          .channel('cms-live-sync')
          .on('postgres_changes', { event: '*', schema: 'public' }, () => {
            loadCmsSnapshot().catch(() => {});
          })
          .subscribe()
      : null;

    return () => {
      active = false;
      unsub();
      if (channel && supabase) {
        supabase.removeChannel(channel);
      }
    };
  }, []);

  return { snapshot, loading, refresh: loadCmsSnapshot };
}

// ---------------- Auth ----------------

export async function getCmsAdminSession(): Promise<{ email: string; role: string } | null> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    if (typeof window === 'undefined') return null;
    const val = window.localStorage.getItem(LS_DEMO_AUTH_KEY);
    return val ? { email: val, role: 'owner' } : null;
  }
  const { data } = await supabase.auth.getSession();
  const email = data.session?.user?.email;
  if (!email) return null;
  const { data: adminRow } = await supabase
    .from('admins')
    .select('role')
    .ilike('email', email)
    .maybeSingle();
  return adminRow ? { email, role: adminRow.role || 'editor' } : { email, role: 'editor' };
}

export async function signInCmsAdmin(email: string, password: string): Promise<{ email: string; role: string }> {
  const supabase = getSupabaseClient();
  const cleanEmail = sanitizePlainText(email, 160) || 'demo@naveenvideoeditor.com';
  if (!supabase) {
    if (!cleanEmail || !password) throw new Error('Enter email and password.');
    window.localStorage.setItem(LS_DEMO_AUTH_KEY, cleanEmail);
    return { email: cleanEmail, role: 'owner' };
  }
  const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
  if (error || !data.user?.email) throw new Error(error?.message || 'Sign in failed.');
  return { email: data.user.email, role: 'owner' };
}

export async function signOutCmsAdmin(): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    if (typeof window !== 'undefined') window.localStorage.removeItem(LS_DEMO_AUTH_KEY);
    return;
  }
  await supabase.auth.signOut();
}

export async function updateCmsAdminPassword(newPassword: string): Promise<void> {
  if (!newPassword || newPassword.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }
  const supabase = getSupabaseClient();
  if (!supabase) {
    return;
  }
  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) throw error;
}

// ---------------- Edge Function helper ----------------

async function invokeEdgeFunction<T = unknown>(fnName: string, body?: unknown): Promise<T> {
  const supabase = getSupabaseClient();
  const baseUrl = supabaseUrl;
  if (!supabase || !baseUrl) {
    throw new Error('Supabase is not configured.');
  }
  const { data: sessData } = await supabase.auth.getSession();
  const jwt = sessData.session?.access_token;
  if (!jwt) throw new Error('Admin login session expired. Sign in again.');

  const res = await fetch(`${baseUrl}/functions/v1/${fnName}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${jwt}`,
      'Content-Type': 'application/json',
      apikey: String(supabaseAnonKey || ''),
    },
    body: JSON.stringify(body || {}),
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(payload?.error || `Edge Function ${fnName} failed (${res.status})`) as Error & {
      status?: number;
      payload?: unknown;
    };
    err.status = res.status;
    err.payload = payload;
    throw err;
  }
  return payload as T;
}

// ---------------- Reference Checking & Delete Guard ----------------

export function getVideoReferencesLocal(snap: CmsSnapshot, videoId: string): VideoReference[] {
  const refs: VideoReference[] = [];
  if (snap.site_settings.hero_video_id === videoId) {
    refs.push({ type: 'hero', id: 'main', label: 'Hero Showcase Video' });
  }
  for (const w of snap.works) {
    if (w.video_id === videoId) refs.push({ type: 'work', id: w.id, label: `Work: ${w.title}` });
  }
  for (const t of snap.testimonials) {
    if (t.video_id === videoId) refs.push({ type: 'testimonial', id: t.id, label: `Testimonial: ${t.client_name}` });
  }
  for (const s of snap.skills) {
    if (s.video_id === videoId) refs.push({ type: 'skill', id: s.id, label: `Skill: ${s.name}` });
  }
  for (const p of snap.packages) {
    if (p.video_id === videoId) refs.push({ type: 'package', id: p.id, label: `Package: ${p.name}` });
  }
  for (const a of snap.about_blocks) {
    if (a.video_id === videoId) refs.push({ type: 'about', id: a.id, label: `About: ${a.role}` });
  }
  for (const sec of snap.sections) {
    if (sec.video_id === videoId) refs.push({ type: 'section', id: sec.id, label: `Section: ${sec.title || sec.type}` });
  }
  return refs;
}

// ---------------- Wistia & Media Library Operations ----------------

const DEMO_WISTIA_CATALOG: Array<{
  wistia_hashed_id: string;
  title: string;
  description: string;
  duration: number;
  thumbnail_url: string;
  project_id: string;
  project_name: string;
  external_url: string;
}> = [
  {
    wistia_hashed_id: 'w9x2c4v8n1',
    title: 'Hospital Brand Launch Film — Apollo Style Promo',
    description: 'Clean doctor interview + B-roll colour grade for clinic awareness.',
    duration: 54,
    thumbnail_url: 'https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg',
    project_id: 'wistia_reels',
    project_name: 'Client Reels & Clinics',
    external_url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
  },
  {
    wistia_hashed_id: 'b7n3m9q2w5',
    title: 'Dental Smile Makeover Speed-Ramp Reel',
    description: 'Before/after reveal synced to punchy percussive SFX.',
    duration: 24,
    thumbnail_url: 'https://i.ytimg.com/vi/YE7VzlLtp-4/hqdefault.jpg',
    project_id: 'wistia_reels',
    project_name: 'Client Reels & Clinics',
    external_url: 'https://www.youtube.com/watch?v=YE7VzlLtp-4',
  },
  {
    wistia_hashed_id: 'r5t8y1u4i7',
    title: 'Fine Dining Chef Table Promo (9:16)',
    description: 'Moody macro food shots, speed ramps, and kinetic captions.',
    duration: 29,
    thumbnail_url: 'https://i.ytimg.com/vi/LXb3EKWsInQ/hqdefault.jpg',
    project_id: 'k9326t4uxn',
    project_name: "Professional's first folder",
    external_url: 'https://www.youtube.com/watch?v=LXb3EKWsInQ',
  },
  {
    wistia_hashed_id: 'z4x7c1v8b2',
    title: 'Real Estate Walkthrough 4K Drone Cut',
    description: 'Architectural stabilizer passes with luxury gold titling.',
    duration: 62,
    thumbnail_url: 'https://i.ytimg.com/vi/ScMzIvxBSi4/hqdefault.jpg',
    project_id: 'k9326t4uxn',
    project_name: "Professional's first folder",
    external_url: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
  },
];

export async function getSupabaseSchemaStatus(): Promise<{
  configured: boolean;
  tablesReady: boolean;
  bucketsReady: boolean;
  existingBuckets: string[];
  message: string;
}> {
  const supabase = getSupabaseClient();
  if (!supabase || !isSupabaseConfigured) {
    return {
      configured: false,
      tablesReady: false,
      bucketsReady: false,
      existingBuckets: [],
      message: 'Supabase environment variables are not configured.',
    };
  }

  const [tableRes, ...bucketProbes] = await Promise.all([
    supabase.from('site_settings').select('id').limit(1),
    supabase.storage.from('images').list('', { limit: 1 }),
    supabase.storage.from('thumbnails').list('', { limit: 1 }),
    supabase.storage.from('videos').list('', { limit: 1 }),
  ]);

  const tablesReady = !tableRes.error;
  const requiredBuckets = ['images', 'thumbnails', 'videos'];
  const bucketNames = requiredBuckets.filter((_, idx) => !bucketProbes[idx]?.error);
  const bucketsReady = bucketNames.length === requiredBuckets.length;

  let message = 'Supabase Database & Storage ready.';
  if (!tablesReady) {
    message = `Tables not initialized (${tableRes.error?.message || 'run supabase/SETUP_ALL.sql in SQL Editor'}).`;
  } else if (!bucketsReady) {
    message = `Connected to Postgres; storage buckets missing (${['images', 'thumbnails', 'videos'].filter((b) => !bucketNames.includes(b)).join(', ')}).`;
  }

  return {
    configured: true,
    tablesReady,
    bucketsReady,
    existingBuckets: bucketNames,
    message,
  };
}

export async function checkWistiaIntegrationHealth(): Promise<{
  connected: boolean;
  mode: 'supabase-edge' | 'supabase-storage' | 'demo-sandbox';
  projectCount: number;
  projects: WistiaProject[];
  latencyMs: number;
  message: string;
}> {
  const started = performance.now();
  if (isSupabaseConfigured) {
    try {
      const res = await invokeEdgeFunction<{ connected: boolean; projects: WistiaProject[] }>('wistia-projects', {
        action: 'list',
      });
      return {
        connected: Boolean(res.connected),
        mode: 'supabase-edge',
        projectCount: res.projects?.length || 0,
        projects: res.projects || [],
        latencyMs: Math.round(performance.now() - started),
        message: 'Connected via Supabase Edge Function (WISTIA_API_TOKEN stored server-side).',
      };
    } catch (err) {
      const schema = await getSupabaseSchemaStatus();
      if (schema.tablesReady || schema.bucketsReady) {
        return {
          connected: true,
          mode: 'supabase-storage',
          projectCount: 1,
          projects: [{ id: 'supabase-storage', name: 'Supabase Storage', media_count: 0 }],
          latencyMs: Math.round(performance.now() - started),
          message: `${schema.message} Direct Supabase Storage active for videos & images.`,
        };
      }
      return {
        connected: false,
        mode: 'supabase-storage',
        projectCount: 0,
        projects: [],
        latencyMs: Math.round(performance.now() - started),
        message: `${schema.message} (${err instanceof Error ? err.message : 'Edge Function not deployed'})`,
      };
    }
  }

  const snap = await loadCmsSnapshot();
  return {
    connected: true,
    mode: 'demo-sandbox',
    projectCount: snap.projects.length,
    projects: snap.projects,
    latencyMs: Math.round(performance.now() - started),
    message: 'Demo Sandbox active (no Supabase env configured). Set VITE_SUPABASE_URL + Edge secrets for live Wistia cloud.',
  };
}

export async function createWistiaProject(name: string, actorEmail = 'admin'): Promise<WistiaProject> {
  const cleanName = sanitizePlainText(name, 100);
  if (!cleanName) throw new Error('Project name is required.');

  if (isSupabaseConfigured) {
    const res = await invokeEdgeFunction<{ project: WistiaProject }>('wistia-projects', {
      action: 'create',
      name: cleanName,
    });
    await loadCmsSnapshot();
    return res.project;
  }

  const snap = await loadCmsSnapshot();
  const project: WistiaProject = {
    id: `proj_${Date.now().toString(36)}`,
    name: cleanName,
    media_count: 0,
  };
  await saveDemoSnapshot(
    appendAudit(
      { ...snap, projects: [...snap.projects, project] },
      actorEmail,
      'create_project',
      'project',
      project.id,
      `Created Wistia folder "${cleanName}"`
    )
  );
  return project;
}

export async function searchWistiaRemoteMedia(
  query: string,
  page = 1,
  projectId = ''
): Promise<{
  items: Array<Omit<VideoRecord, 'id' | 'player_config' | 'published' | 'tags' | 'custom_thumbnail_url'>>;
  has_more: boolean;
}> {
  if (isSupabaseConfigured) {
    const res = await invokeEdgeFunction<{
      items: Array<Omit<VideoRecord, 'id' | 'player_config' | 'published' | 'tags' | 'custom_thumbnail_url'>>;
      has_more: boolean;
    }>('wistia-list-media', { search: query, page, per_page: 20, project_id: projectId });
    return res;
  }

  const q = query.trim().toLowerCase();
  const filtered = DEMO_WISTIA_CATALOG.filter((item) => {
    if (projectId && item.project_id !== projectId) return false;
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.wistia_hashed_id.toLowerCase().includes(q)
    );
  }).map((m) => ({
    ...m,
    status: 'ready' as const,
    created_at: new Date().toISOString(),
  }));

  return { items: filtered, has_more: false };
}

export async function importExistingWistiaVideo(
  item: {
    wistia_hashed_id: string;
    title: string;
    description?: string;
    duration?: number;
    thumbnail_url?: string;
    project_id?: string;
    project_name?: string;
    external_url?: string;
  },
  actorEmail = 'admin'
): Promise<VideoRecord> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const { data, error } = await supabase
      .from('videos')
      .upsert(
        {
          wistia_hashed_id: sanitizePlainText(item.wistia_hashed_id, 60),
          title: sanitizePlainText(item.title, 160),
          description: sanitizePlainText(item.description || '', 1000),
          duration: Number(item.duration || 0),
          thumbnail_url: item.thumbnail_url || '',
          status: 'ready',
          project_id: item.project_id || '',
          project_name: item.project_name || '',
          published: true,
        },
        { onConflict: 'wistia_hashed_id' }
      )
      .select('*')
      .single();
    if (error) throw error;
    await loadCmsSnapshot();
    return data as VideoRecord;
  }

  const snap = await loadCmsSnapshot();
  const existing = snap.videos.find((v) => v.wistia_hashed_id === item.wistia_hashed_id);
  if (existing) return existing;

  const created: VideoRecord = {
    id: `vid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    wistia_hashed_id: sanitizePlainText(item.wistia_hashed_id, 60),
    title: sanitizePlainText(item.title, 160),
    description: sanitizePlainText(item.description || '', 1000),
    duration: Number(item.duration || 0),
    thumbnail_url: item.thumbnail_url || '',
    custom_thumbnail_url: '',
    status: 'ready',
    project_id: item.project_id || '',
    project_name: item.project_name || '',
    tags: ['imported'],
    player_config: {},
    published: true,
    created_at: new Date().toISOString(),
    external_url: item.external_url,
  };

  await saveDemoSnapshot(
    appendAudit(
      { ...snap, videos: [created, ...snap.videos] },
      actorEmail,
      'import_wistia_video',
      'video',
      created.id,
      `Imported Wistia video "${created.title}" (${created.wistia_hashed_id})`
    )
  );
  return created;
}

export function validateVideoFile(file: File): string | null {
  if (!ALLOWED_VIDEO_MIME.has(file.type) && !ALLOWED_VIDEO_EXT.test(file.name)) {
    return 'Unsupported video type. Please select MP4, WebM, or MOV.';
  }
  if (file.size <= 0 || file.size > MAX_VIDEO_BYTES) {
    return 'Video size must be between 1 byte and 200 MB.';
  }
  return null;
}

function makeFallbackPosterSvg(title: string): string {
  const safe = sanitizePlainText(title, 36).replace(/&/g, '&amp;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#231F29"/><stop offset="100%" stop-color="#3C2F25"/></linearGradient></defs><rect width="640" height="480" fill="url(#g)"/><circle cx="320" cy="215" r="46" fill="#E8C547" fill-opacity="0.22" stroke="#E8C547" stroke-width="2"/><polygon points="308,195 344,215 308,235" fill="#E8C547"/><text x="320" y="310" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#F4F2EE">${safe || 'Uploaded Video'}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

async function uploadVideoDirectToSupabaseStorage(
  source: { file?: File; importUrl?: string; name: string; description?: string; projectId?: string; tags?: string[] },
  cleanTitle: string,
  cleanDesc: string,
  onProgress?: (pct: number) => void,
  signal?: AbortSignal
): Promise<VideoRecord> {
  const supabase = getSupabaseClient()!;
  await ensureSupabaseBaselineSeeded(supabase);
  const { data: sess } = await supabase.auth.getSession();
  const jwt = sess.session?.access_token;
  if (!jwt) throw new Error('Admin login expired. Sign in again.');

  let localUrl = source.importUrl || '';
  let storagePath = '';
  let thumbUrl = '';
  let duration = 0;

  if (source.file) {
    try {
      const frame = await extractVideoFrame(source.file, 0.5);
      duration = frame.duration || 0;
      const thumbPath = `videos/${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}.webp`;
      const { error: thumbErr } = await supabase.storage.from('thumbnails').upload(thumbPath, frame.blob, {
        contentType: 'image/webp',
        upsert: true,
      });
      if (!thumbErr) {
        thumbUrl = supabase.storage.from('thumbnails').getPublicUrl(thumbPath).data.publicUrl;
      } else {
        thumbUrl = frame.dataUrl;
      }
    } catch {
      thumbUrl = makeFallbackPosterSvg(cleanTitle);
    }

    const safeFileName = source.file.name.replace(/[^a-zA-Z0-9._-]+/g, '-');
    storagePath = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}-${safeFileName}`;

    await new Promise<void>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${supabaseUrl}/storage/v1/object/videos/${encodeURI(storagePath)}`);
      xhr.setRequestHeader('Authorization', `Bearer ${jwt}`);
      xhr.setRequestHeader('apikey', String(supabaseAnonKey || ''));
      xhr.setRequestHeader('Content-Type', source.file!.type || 'video/mp4');
      xhr.setRequestHeader('x-upsert', 'true');

      if (signal) {
        if (signal.aborted) {
          xhr.abort();
          reject(new DOMException('Upload cancelled', 'AbortError'));
          return;
        }
        signal.addEventListener('abort', () => xhr.abort(), { once: true });
      }

      xhr.upload.onprogress = (ev) => {
        if (ev.lengthComputable && onProgress) {
          onProgress(Math.round((ev.loaded / ev.total) * 100));
        }
      };
      xhr.onabort = () => reject(new DOMException('Upload cancelled', 'AbortError'));
      xhr.onerror = () => reject(new Error('Network error uploading video to Supabase Storage.'));
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve();
        } else {
          let errMsg = `Supabase Storage upload failed (${xhr.status})`;
          try {
            const parsed = JSON.parse(xhr.responseText || '{}');
            if (parsed?.message || parsed?.error) errMsg = parsed.message || parsed.error;
          } catch {}
          reject(new Error(errMsg));
        }
      };
      xhr.send(source.file!);
    });

    localUrl = supabase.storage.from('videos').getPublicUrl(storagePath).data.publicUrl;
  } else {
    thumbUrl = makeFallbackPosterSvg(cleanTitle);
    onProgress?.(100);
  }

  const hashedId = `sb_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const { data: inserted, error: insErr } = await supabase
    .from('videos')
    .insert({
      wistia_hashed_id: hashedId,
      title: cleanTitle,
      description: cleanDesc,
      duration,
      thumbnail_url: thumbUrl || makeFallbackPosterSvg(cleanTitle),
      custom_thumbnail_url: '',
      status: 'ready',
      project_id: source.projectId || 'supabase-storage',
      project_name: 'Supabase Storage',
      tags: source.tags || ['supabase-storage'],
      player_config: {},
      published: true,
      local_url: localUrl,
      storage_path: storagePath,
      external_url: source.importUrl || null,
    })
    .select('*')
    .single();

  if (insErr) throw insErr;
  await loadCmsSnapshot();
  return inserted as VideoRecord;
}

export async function uploadVideoToWistia(
  source: { file?: File; importUrl?: string; name: string; description?: string; projectId?: string; tags?: string[] },
  onProgress?: (pct: number) => void,
  signal?: AbortSignal,
  actorEmail = 'admin'
): Promise<VideoRecord> {
  if (source.file) {
    const err = validateVideoFile(source.file);
    if (err) throw new Error(err);
  } else if (!source.importUrl || !/^https?:\/\//i.test(source.importUrl)) {
    throw new Error('Provide a video file or valid http(s) URL.');
  }

  const cleanTitle = sanitizePlainText(source.name || source.file?.name.replace(/\.[^.]+$/, '') || 'New Video', 160);
  const cleanDesc = sanitizePlainText(source.description || '', 1000);

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const baseUrl = supabaseUrl;
    const { data: sess } = await supabase.auth.getSession();
    const jwt = sess.session?.access_token;
    if (!jwt) throw new Error('Admin login expired.');

    try {
      const resData = await new Promise<{ video: VideoRecord }>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `${baseUrl}/functions/v1/wistia-upload`);
        xhr.setRequestHeader('Authorization', `Bearer ${jwt}`);
        xhr.setRequestHeader('apikey', String(supabaseAnonKey || ''));

        if (signal) {
          if (signal.aborted) {
            xhr.abort();
            reject(new DOMException('Upload cancelled', 'AbortError'));
            return;
          }
          signal.addEventListener('abort', () => xhr.abort(), { once: true });
        }

        xhr.upload.onprogress = (ev) => {
          if (ev.lengthComputable && onProgress) {
            onProgress(Math.round((ev.loaded / ev.total) * 100));
          }
        };
        xhr.onabort = () => reject(new DOMException('Upload cancelled', 'AbortError'));
        xhr.onerror = () => reject(Object.assign(new Error('Edge Function unreachable'), { fallbackEligible: true }));
        xhr.onload = () => {
          try {
            const parsed = JSON.parse(xhr.responseText || '{}');
            if (xhr.status >= 200 && xhr.status < 300) resolve(parsed);
            else {
              reject(
                Object.assign(new Error(parsed?.error || `Upload failed (${xhr.status})`), {
                  status: xhr.status,
                  fallbackEligible: xhr.status === 404 || xhr.status === 502 || xhr.status === 503,
                })
              );
            }
          } catch {
            reject(
              Object.assign(new Error(`Upload failed (${xhr.status})`), {
                status: xhr.status,
                fallbackEligible: xhr.status === 404 || xhr.status === 502 || xhr.status === 503,
              })
            );
          }
        };

        if (source.file) {
          const form = new FormData();
          form.set('file', source.file, source.file.name);
          form.set('name', cleanTitle);
          form.set('description', cleanDesc);
          if (source.projectId) form.set('project_id', source.projectId);
          xhr.send(form);
        } else {
          xhr.setRequestHeader('Content-Type', 'application/json');
          xhr.send(
            JSON.stringify({
              import_url: source.importUrl,
              name: cleanTitle,
              description: cleanDesc,
              project_id: source.projectId || '',
            })
          );
        }
      });

      await loadCmsSnapshot();
      return resData.video;
    } catch (err: any) {
      if (err?.name === 'AbortError') throw err;
      if (err?.fallbackEligible) {
        return uploadVideoDirectToSupabaseStorage(source, cleanTitle, cleanDesc, onProgress, signal);
      }
      throw err;
    }
  }

  // Demo Sandbox Upload: upload binary to Vite bridge (with XHR progress + cancel support)
  let localUrl = source.importUrl || '';
  let thumbUrl = '';
  let duration = 0;

  if (source.file) {
    // Capture a real poster frame + duration before/alongside uploading
    try {
      const frame = await extractVideoFrame(source.file, 0.5);
      duration = frame.duration || 12;
      const thumbRes = await fetch(`/__cms_api/blob?name=${encodeURIComponent('thumb.webp')}`, {
        method: 'POST',
        body: frame.blob,
      });
      if (thumbRes.ok) {
        const tj = await thumbRes.json();
        thumbUrl = tj.url;
      } else {
        thumbUrl = frame.dataUrl;
      }
    } catch {
      thumbUrl = makeFallbackPosterSvg(cleanTitle);
      duration = 15;
    }

    // Stream upload via XHR so real progress & AbortController cancel work cleanly
    if (bridgeAvailable !== false) {
      localUrl = await new Promise<string>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', `/__cms_api/blob?name=${encodeURIComponent(source.file!.name)}`);
        if (signal) {
          if (signal.aborted) {
            reject(new DOMException('Upload cancelled', 'AbortError'));
            return;
          }
          signal.addEventListener('abort', () => xhr.abort(), { once: true });
        }
        xhr.upload.onprogress = (ev) => {
          if (ev.lengthComputable && onProgress) {
            onProgress(Math.min(95, Math.round((ev.loaded / ev.total) * 95)));
          }
        };
        xhr.onabort = () => reject(new DOMException('Upload cancelled', 'AbortError'));
        xhr.onerror = () => reject(new Error('Upload transport failed.'));
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            const parsed = JSON.parse(xhr.responseText || '{}');
            resolve(parsed.url || '');
          } else {
            resolve(URL.createObjectURL(source.file!));
          }
        };
        xhr.send(source.file!);
      });
    } else {
      localUrl = URL.createObjectURL(source.file);
    }
  } else {
    thumbUrl = makeFallbackPosterSvg(cleanTitle);
  }

  // Smoothly finish progress bar for small local files so UX progress state is observable
  for (const pct of [40, 75, 100]) {
    if (signal?.aborted) throw new DOMException('Upload cancelled', 'AbortError');
    onProgress?.(pct);
    await new Promise((r) => setTimeout(r, 120));
  }

  const snap = await loadCmsSnapshot();
  const project = snap.projects.find((p) => p.id === source.projectId);
  const videoId = `vid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
  const hashedId = `demo_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

  const created: VideoRecord = {
    id: videoId,
    wistia_hashed_id: hashedId,
    title: cleanTitle,
    description: cleanDesc,
    duration,
    thumbnail_url: thumbUrl || makeFallbackPosterSvg(cleanTitle),
    custom_thumbnail_url: '',
    status: 'queued',
    project_id: project?.id || source.projectId || '',
    project_name: project?.name || '',
    tags: source.tags || [],
    player_config: {},
    published: true,
    created_at: new Date().toISOString(),
    local_url: localUrl,
  };

  return withDemoWrite(async () => {
    const latest = await loadCmsSnapshot();
    const createdCopy = { ...created };
    await saveDemoSnapshot(
      appendAudit(
        { ...latest, videos: [createdCopy, ...latest.videos] },
        actorEmail,
        'upload_video',
        'video',
        createdCopy.id,
        `Uploaded "${createdCopy.title}" (${hashedId})`
      )
    );
    return createdCopy;
  });
}

export async function pollVideoStatus(
  videoId: string,
  onStatus?: (video: VideoRecord) => void
): Promise<VideoRecord | null> {
  if (isSupabaseConfigured) {
    const snap = await loadCmsSnapshot();
    const row = snap.videos.find((v) => v.id === videoId);
    if (!row) return null;
    if (row.status === 'ready' || row.status === 'failed') {
      onStatus?.(row);
      return row;
    }
    const res = await invokeEdgeFunction<{ video: VideoRecord }>('wistia-sync', {
      hashed_id: row.wistia_hashed_id,
    });
    await loadCmsSnapshot();
    onStatus?.(res.video);
    return res.video;
  }

  // Demo sandbox transitions queued -> processing -> ready asynchronously
  await new Promise((r) => setTimeout(r, 450));
  await withDemoWrite(async () => {
    const snap = await loadCmsSnapshot();
    const target = snap.videos.find((v) => v.id === videoId);
    if (target && target.status === 'queued') {
      const proc: VideoRecord = { ...target, status: 'processing', updated_at: new Date().toISOString() };
      await saveDemoSnapshot({ ...snap, videos: snap.videos.map((v) => (v.id === videoId ? proc : v)) });
      onStatus?.(proc);
    }
  });

  await new Promise((r) => setTimeout(r, 550));
  return withDemoWrite(async () => {
    const snap = await loadCmsSnapshot();
    const target = snap.videos.find((v) => v.id === videoId);
    if (!target) return null;
    if (target.status !== 'ready') {
      const ready: VideoRecord = { ...target, status: 'ready', updated_at: new Date().toISOString() };
      await saveDemoSnapshot({ ...snap, videos: snap.videos.map((v) => (v.id === videoId ? ready : v)) });
      onStatus?.(ready);
      return ready;
    }
    return target;
  });
}

export async function updateWistiaVideoMeta(
  videoId: string,
  patch: Partial<Pick<VideoRecord, 'title' | 'description' | 'tags' | 'custom_thumbnail_url' | 'player_config' | 'project_id' | 'project_name'>>,
  actorEmail = 'admin'
): Promise<VideoRecord> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    try {
      const res = await invokeEdgeFunction<{ video: VideoRecord }>('wistia-media-update', {
        action: 'update',
        video_id: videoId,
        name: patch.title,
        description: patch.description,
        tags: patch.tags,
        custom_thumbnail_url: patch.custom_thumbnail_url,
        player_config: patch.player_config,
      });
      await loadCmsSnapshot();
      return res.video;
    } catch {
      const updatePayload: Record<string, unknown> = { updated_at: new Date().toISOString() };
      if (patch.title !== undefined) updatePayload.title = sanitizePlainText(patch.title, 160);
      if (patch.description !== undefined) updatePayload.description = sanitizePlainText(patch.description, 2000);
      if (patch.tags !== undefined) updatePayload.tags = patch.tags;
      if (patch.custom_thumbnail_url !== undefined) updatePayload.custom_thumbnail_url = patch.custom_thumbnail_url;
      if (patch.player_config !== undefined) updatePayload.player_config = patch.player_config;
      if (patch.project_id !== undefined) updatePayload.project_id = patch.project_id;
      if (patch.project_name !== undefined) updatePayload.project_name = patch.project_name;

      const { data, error } = await supabase
        .from('videos')
        .update(updatePayload)
        .eq('id', videoId)
        .select('*')
        .single();
      if (error) throw error;
      await loadCmsSnapshot();
      return data as VideoRecord;
    }
  }

  const snap = await loadCmsSnapshot();
  let updated: VideoRecord | null = null;
  const nextVideos = snap.videos.map((v) => {
    if (v.id !== videoId) return v;
    updated = {
      ...v,
      ...patch,
      title: patch.title !== undefined ? sanitizePlainText(patch.title, 160) : v.title,
      description: patch.description !== undefined ? sanitizePlainText(patch.description, 2000) : v.description,
      updated_at: new Date().toISOString(),
    };
    return updated;
  });
  if (!updated) throw new Error('Video not found.');
  await saveDemoSnapshot(
    appendAudit(
      { ...snap, videos: nextVideos },
      actorEmail,
      'update_video',
      'video',
      videoId,
      `Updated video "${(updated as VideoRecord).title}"`
    )
  );
  return updated;
}

export async function checkVideoUsage(videoId: string): Promise<VideoReference[]> {
  if (isSupabaseConfigured) {
    try {
      const res = await invokeEdgeFunction<{ references: VideoReference[] }>('wistia-media-update', {
        action: 'check_references',
        video_id: videoId,
      });
      return res.references || [];
    } catch {
      const snap = await loadCmsSnapshot();
      return getVideoReferencesLocal(snap, videoId);
    }
  }
  const snap = await loadCmsSnapshot();
  return getVideoReferencesLocal(snap, videoId);
}

export async function deleteVideoFromCms(videoId: string, force = false, actorEmail = 'admin'): Promise<{ deleted: boolean; references?: VideoReference[] }> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    try {
      await invokeEdgeFunction('wistia-media-update', {
        action: 'delete',
        video_id: videoId,
        force,
      });
      await loadCmsSnapshot();
      return { deleted: true };
    } catch (err: any) {
      if (err?.status === 409 && err?.payload?.references) {
        return { deleted: false, references: err.payload.references };
      }
      if (err?.status && err.status !== 404 && err.status !== 502 && err.status !== 503) {
        throw err;
      }
      const snap = await loadCmsSnapshot();
      const refs = getVideoReferencesLocal(snap, videoId);
      if (refs.length > 0 && !force) {
        return { deleted: false, references: refs };
      }
      const { data: row } = await supabase
        .from('videos')
        .select('storage_path')
        .eq('id', videoId)
        .maybeSingle();
      if (row?.storage_path) {
        await supabase.storage.from('videos').remove([row.storage_path]).catch(() => {});
      }
      const { error: delErr } = await supabase.from('videos').delete().eq('id', videoId);
      if (delErr) throw delErr;
      await loadCmsSnapshot();
      return { deleted: true };
    }
  }

  const snap = await loadCmsSnapshot();
  const refs = getVideoReferencesLocal(snap, videoId);
  if (refs.length > 0 && !force) {
    return { deleted: false, references: refs };
  }

  const target = snap.videos.find((v) => v.id === videoId);
  if (target?.local_url?.startsWith('/__cms_api/blob/')) {
    await fetch(target.local_url, { method: 'DELETE' }).catch(() => {});
  }

  const next: CmsSnapshot = {
    ...snap,
    videos: snap.videos.filter((v) => v.id !== videoId),
    site_settings:
      snap.site_settings.hero_video_id === videoId
        ? { ...snap.site_settings, hero_video_id: null }
        : snap.site_settings,
    works: snap.works.map((w) => (w.video_id === videoId ? { ...w, video_id: null } : w)),
    testimonials: snap.testimonials.map((t) => (t.video_id === videoId ? { ...t, video_id: null } : t)),
    skills: snap.skills.map((s) => (s.video_id === videoId ? { ...s, video_id: null } : s)),
    packages: snap.packages.map((p) => (p.video_id === videoId ? { ...p, video_id: null } : p)),
    about_blocks: snap.about_blocks.map((a) => (a.video_id === videoId ? { ...a, video_id: null } : a)),
    sections: snap.sections.map((sec) => (sec.video_id === videoId ? { ...sec, video_id: null } : sec)),
  };

  await saveDemoSnapshot(
    appendAudit(
      next,
      actorEmail,
      'delete_video',
      'video',
      videoId,
      `Deleted video "${target?.title || videoId}" (${target?.wistia_hashed_id || ''})`
    )
  );
  return { deleted: true };
}

export async function syncAllVideosFromWistia(actorEmail = 'admin'): Promise<{ syncedCount: number }> {
  if (isSupabaseConfigured) {
    try {
      const res = await invokeEdgeFunction<{ synced: VideoRecord[] }>('wistia-sync', { sync_all: true });
      await loadCmsSnapshot();
      return { syncedCount: res.synced?.length || 0 };
    } catch {
      const supabase = getSupabaseClient()!;
      await ensureSupabaseBaselineSeeded(supabase);
      await loadCmsSnapshot();
      const snap = getCachedSnapshot();
      return { syncedCount: snap.videos.length };
    }
  }
  const snap = await loadCmsSnapshot();
  const updated = snap.videos.map((v) => ({
    ...v,
    status: 'ready' as const,
    updated_at: new Date().toISOString(),
  }));
  await saveDemoSnapshot(
    appendAudit(
      { ...snap, videos: updated },
      actorEmail,
      'sync_all_videos',
      'video',
      'batch',
      `Re-synced ${updated.length} videos with Wistia`
    )
  );
  return { syncedCount: updated.length };
}

export async function syncLocalPortfolioVideosToSupabase(
  onProgress?: (info: { done: number; total: number; currentTitle: string }) => void
): Promise<{ uploadedCount: number; skippedCount: number }> {
  const supabase = getSupabaseClient();
  if (!supabase || !isSupabaseConfigured) {
    throw new Error('Supabase is not configured.');
  }
  const { data: sess } = await supabase.auth.getSession();
  if (!sess.session?.access_token) {
    throw new Error('Sign in as Supabase Admin first.');
  }

  await ensureSupabaseBaselineSeeded(supabase);
  const snap = await loadCmsSnapshot();
  const pending = snap.videos.filter(
    (v) => v.local_url && v.local_url.startsWith('/__portfolio_media/')
  );

  let uploadedCount = 0;
  const skippedCount = snap.videos.length - pending.length;

  for (let i = 0; i < pending.length; i++) {
    const v = pending[i];
    onProgress?.({ done: i, total: pending.length, currentTitle: v.title });

    const vidRes = await fetch(v.local_url!);
    if (!vidRes.ok) continue;
    const vidBlob = await vidRes.blob();
    const safeSlug = v.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || v.id;
    const videoPath = `portfolio/${safeSlug}-${v.id.slice(0, 8)}.mp4`;

    const { error: upErr } = await supabase.storage.from('videos').upload(videoPath, vidBlob, {
      contentType: 'video/mp4',
      upsert: true,
    });
    if (upErr) throw upErr;

    const publicVideoUrl = supabase.storage.from('videos').getPublicUrl(videoPath).data.publicUrl;
    let finalThumbUrl = v.thumbnail_url;

    if (v.thumbnail_url && v.thumbnail_url.startsWith('/thumbs/')) {
      const thRes = await fetch(v.thumbnail_url);
      if (thRes.ok) {
        const thBlob = await thRes.blob();
        const thPath = `portfolio/${safeSlug}-${v.id.slice(0, 8)}.webp`;
        const { error: thErr } = await supabase.storage.from('thumbnails').upload(thPath, thBlob, {
          contentType: 'image/webp',
          upsert: true,
        });
        if (!thErr) {
          finalThumbUrl = supabase.storage.from('thumbnails').getPublicUrl(thPath).data.publicUrl;
        }
      }
    }

    const dbId = toStableUuid(v.id) || v.id;
    await supabase
      .from('videos')
      .update({
        local_url: publicVideoUrl,
        storage_path: videoPath,
        thumbnail_url: finalThumbUrl,
        updated_at: new Date().toISOString(),
      })
      .eq('id', dbId);

    if (v.project_id === 'testimonials') {
      await supabase
        .from('testimonials')
        .update({
          video_url: publicVideoUrl,
          thumbnail_url: finalThumbUrl,
        })
        .eq('video_id', dbId);
    }

    uploadedCount += 1;
    onProgress?.({ done: i + 1, total: pending.length, currentTitle: v.title });
  }

  await loadCmsSnapshot();
  return { uploadedCount, skippedCount };
}

// ---------------- Image Library (Supabase Storage + WebP Resize) ----------------

export async function uploadWebPImage(
  file: File,
  options: { maxWidth?: number; maxHeight?: number; bucket?: 'images' | 'thumbnails'; crop?: { aspectRatio: number; zoom?: number; offsetX?: number; offsetY?: number }; tags?: string[] } = {},
  actorEmail = 'admin'
): Promise<ImageAsset> {
  const resized = await resizeImageToWebP(file, {
    maxWidth: options.maxWidth ?? 1280,
    maxHeight: options.maxHeight ?? 1280,
    crop: options.crop,
  });

  const bucket = options.bucket ?? 'images';
  const supabase = getSupabaseClient();

  let url = resized.dataUrl;
  let storagePath = '';

  if (supabase) {
    storagePath = `${bucket}/${Date.now().toString(36)}-${resized.fileName}`;
    const { error } = await supabase.storage.from(bucket).upload(storagePath, resized.blob, {
      contentType: 'image/webp',
      upsert: true,
    });
    if (error) throw error;
    const { data: pub } = supabase.storage.from(bucket).getPublicUrl(storagePath);
    url = pub.publicUrl;

    const { data: row, error: insErr } = await supabase
      .from('image_assets')
      .insert({
        name: resized.fileName,
        url,
        storage_path: storagePath,
        width: resized.width,
        height: resized.height,
        size_bytes: resized.sizeBytes,
        tags: options.tags || [],
        published: true,
      })
      .select('*')
      .single();
    if (insErr) throw insErr;
    await loadCmsSnapshot();
    return row as ImageAsset;
  }

  if (bridgeAvailable !== false) {
    const res = await fetch(`/__cms_api/blob?name=${encodeURIComponent(resized.fileName)}`, {
      method: 'POST',
      body: resized.blob,
    });
    if (res.ok) {
      const j = await res.json();
      url = j.url;
    }
  }

  const asset: ImageAsset = {
    id: `img-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    name: resized.fileName,
    url,
    storage_path: storagePath,
    width: resized.width,
    height: resized.height,
    size_bytes: resized.sizeBytes,
    tags: options.tags || [],
    published: true,
    created_at: new Date().toISOString(),
  };

  const snap = await loadCmsSnapshot();
  await saveDemoSnapshot(
    appendAudit(
      { ...snap, image_assets: [asset, ...snap.image_assets] },
      actorEmail,
      'upload_image',
      'image_asset',
      asset.id,
      `Uploaded WebP image "${asset.name}" (${asset.width}x${asset.height})`
    )
  );
  return asset;
}

export async function deleteImageAsset(id: string, actorEmail = 'admin'): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    const { data: row } = await supabase.from('image_assets').select('storage_path').eq('id', id).maybeSingle();
    if (row?.storage_path) {
      const bucket = row.storage_path.startsWith('thumbnails/') ? 'thumbnails' : 'images';
      await supabase.storage.from(bucket).remove([row.storage_path]).catch(() => {});
    }
    const { error } = await supabase.from('image_assets').delete().eq('id', id);
    if (error) throw error;
    await loadCmsSnapshot();
    return;
  }

  const snap = await loadCmsSnapshot();
  const target = snap.image_assets.find((i) => i.id === id);
  if (target?.url?.startsWith('/__cms_api/blob/')) {
    await fetch(target.url, { method: 'DELETE' }).catch(() => {});
  }
  await saveDemoSnapshot(
    appendAudit(
      { ...snap, image_assets: snap.image_assets.filter((i) => i.id !== id) },
      actorEmail,
      'delete_image',
      'image_asset',
      id,
      `Deleted image "${target?.name || id}"`
    )
  );
}

// ---------------- Generic CMS Mutators ----------------

type CollectionKey =
  | 'skill_categories'
  | 'skills'
  | 'work_categories'
  | 'works'
  | 'packages'
  | 'testimonials'
  | 'about_blocks'
  | 'stats'
  | 'social_links'
  | 'pages'
  | 'sections'
  | 'messages'
  | 'admins';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function newCmsUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function hash32Hex(input: string, seed: number): string {
  let h = seed >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

export function toStableUuid(rawId: string | null | undefined): string | null {
  if (!rawId) return null;
  if (UUID_RE.test(rawId)) return rawId.toLowerCase();
  const h1 = hash32Hex(rawId, 0x811c9dc5);
  const h2 = hash32Hex(rawId, 0x9e3779b1);
  const h3 = hash32Hex(rawId, 0x85ebca6b);
  const h4 = hash32Hex(rawId, 0xc2b2ae35);
  const hex = `${h1}${h2}${h3}${h4}`;
  const vChar = '4';
  const variantNibble = ((parseInt(hex[16], 16) & 0x3) | 0x8).toString(16);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${vChar}${hex.slice(13, 16)}-${variantNibble}${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

let baselineSeedDone = false;

async function ensureSupabaseBaselineSeeded(supabase: NonNullable<ReturnType<typeof getSupabaseClient>>): Promise<void> {
  if (baselineSeedDone) return;
  try {
    const [pagesR, vR, wcR, wR, scR, sR, tR, aR, stR, slR, secR] = await Promise.all([
      supabase.from('pages').select('id,slug'),
      supabase.from('videos').select('id').limit(1),
      supabase.from('work_categories').select('id').limit(1),
      supabase.from('works').select('id').limit(1),
      supabase.from('skill_categories').select('id').limit(1),
      supabase.from('skills').select('id').limit(1),
      supabase.from('testimonials').select('id').limit(1),
      supabase.from('about_blocks').select('id').limit(1),
      supabase.from('stats').select('id').limit(1),
      supabase.from('social_links').select('id').limit(1),
      supabase.from('sections').select('id').limit(1),
    ]);

    const base = createInitialSnapshot();
    const pageSlugToId = new Map<string, string>(
      ((pagesR.data || []) as Array<{ id: string; slug: string }>).map((p) => [p.slug, p.id])
    );

    if (vR.data && vR.data.length === 0) {
      const videoRows = base.videos.map((v) => ({
        id: toStableUuid(v.id),
        wistia_hashed_id: v.wistia_hashed_id,
        title: v.title,
        description: v.description,
        duration: v.duration,
        thumbnail_url: v.thumbnail_url,
        custom_thumbnail_url: v.custom_thumbnail_url,
        local_url: v.local_url || '',
        storage_path: v.storage_path || '',
        external_url: v.external_url || '',
        status: v.status,
        project_id: v.project_id,
        project_name: v.project_name,
        tags: v.tags,
        player_config: v.player_config || {},
        published: v.published,
      }));
      await supabase.from('videos').upsert(videoRows, { onConflict: 'id' });
    }

    if (wcR.data && wcR.data.length === 0) {
      await supabase.from('work_categories').upsert(
        base.work_categories.map((c) => ({ ...c, id: toStableUuid(c.id) })),
        { onConflict: 'id' }
      );
    }

    if (scR.data && scR.data.length === 0) {
      await supabase.from('skill_categories').upsert(
        base.skill_categories.map((c) => ({ ...c, id: toStableUuid(c.id) })),
        { onConflict: 'id' }
      );
    }

    if (wR.data && wR.data.length === 0) {
      await supabase.from('works').upsert(
        base.works.map((w) => ({
          id: toStableUuid(w.id),
          category_id: toStableUuid(w.category_id),
          title: w.title,
          client_name: w.client_name,
          description: w.description,
          video_id: toStableUuid(w.video_id),
          custom_thumbnail_url: w.custom_thumbnail_url,
          vertical: w.vertical,
          aspect_ratio: w.aspect_ratio,
          player_config: w.player_config || {},
          featured: w.featured,
          published: w.published,
          sort_order: w.sort_order,
        })),
        { onConflict: 'id' }
      );
    }

    if (sR.data && sR.data.length === 0) {
      await supabase.from('skills').upsert(
        base.skills.map((s) => ({
          ...s,
          id: toStableUuid(s.id),
          category_id: toStableUuid(s.category_id),
          video_id: toStableUuid(s.video_id),
        })),
        { onConflict: 'id' }
      );
    }

    if (tR.data && tR.data.length === 0) {
      await supabase.from('testimonials').upsert(
        base.testimonials.map((t) => ({
          ...t,
          id: toStableUuid(t.id),
          video_id: toStableUuid(t.video_id),
        })),
        { onConflict: 'id' }
      );
    }

    if (aR.data && aR.data.length === 0) {
      await supabase.from('about_blocks').upsert(
        base.about_blocks.map((a) => ({
          ...a,
          id: toStableUuid(a.id),
          video_id: toStableUuid(a.video_id),
        })),
        { onConflict: 'id' }
      );
    }

    if (stR.data && stR.data.length === 0) {
      await supabase.from('stats').upsert(
        base.stats.map((st) => ({ ...st, id: toStableUuid(st.id) })),
        { onConflict: 'id' }
      );
    }

    if (slR.data && slR.data.length === 0) {
      await supabase.from('social_links').upsert(
        base.social_links.map((sl) => ({ ...sl, id: toStableUuid(sl.id) })),
        { onConflict: 'id' }
      );
    }

    if (secR.data && secR.data.length === 0 && pageSlugToId.size > 0) {
      const secRows = base.sections
        .map((sec) => {
          const slug = sec.page_id.replace(/^page-/, '');
          const pid = pageSlugToId.get(slug);
          if (!pid) return null;
          return {
            ...sec,
            id: toStableUuid(sec.id),
            page_id: pid,
            video_id: toStableUuid(sec.video_id),
          };
        })
        .filter(Boolean);
      if (secRows.length > 0) {
        await supabase.from('sections').upsert(secRows as any[], { onConflict: 'id' });
      }
    }

    baselineSeedDone = true;
  } catch {
    // Allow retry on next admin write if permissions/network fail
  }
}

export async function saveSiteSettings(patch: Partial<SiteSettings>, actorEmail = 'admin'): Promise<SiteSettings> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await ensureSupabaseBaselineSeeded(supabase);
    const normalizedPatch: Record<string, unknown> = { ...patch };
    if (patch.hero_video_id !== undefined) {
      normalizedPatch.hero_video_id = toStableUuid(patch.hero_video_id);
    }
    const { data, error } = await supabase
      .from('site_settings')
      .upsert({ id: 'main', ...normalizedPatch, updated_at: new Date().toISOString() }, { onConflict: 'id' })
      .select('*')
      .single();
    if (error) throw error;
    await loadCmsSnapshot();
    return data as SiteSettings;
  }

  return withDemoWrite(async () => {
    const snap = await loadCmsSnapshot();
    const updated: SiteSettings = {
      ...snap.site_settings,
      ...patch,
      global_player_config: patch.global_player_config
        ? { ...snap.site_settings.global_player_config, ...patch.global_player_config }
        : snap.site_settings.global_player_config,
      theme: patch.theme ? { ...snap.site_settings.theme, ...patch.theme } : snap.site_settings.theme,
    };
    await saveDemoSnapshot(
      appendAudit(
        { ...snap, site_settings: updated },
        actorEmail,
        'update_site_settings',
        'site_settings',
        'main',
        'Updated Site Settings & Configuration'
      )
    );
    return updated;
  });
}

export async function saveThemeConfig(theme: ThemeConfig, actorEmail = 'admin'): Promise<SiteSettings> {
  return saveSiteSettings({ theme }, actorEmail);
}

export async function resetThemeToDefault(actorEmail = 'admin'): Promise<SiteSettings> {
  return saveSiteSettings({ theme: { ...DEFAULT_THEME_CONFIG } }, actorEmail);
}

export async function saveGlobalPlayerConfig(config: PlayerConfig, actorEmail = 'admin'): Promise<SiteSettings> {
  return saveSiteSettings({ global_player_config: config }, actorEmail);
}

export async function upsertCollectionItem<K extends CollectionKey>(
  table: K,
  item: CmsSnapshot[K][number],
  actorEmail = 'admin'
): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await ensureSupabaseBaselineSeeded(supabase);
    const payload: Record<string, any> = { ...(item as any) };
    if (payload.id) payload.id = toStableUuid(String(payload.id)) || newCmsUuid();
    if ('category_id' in payload && payload.category_id) {
      payload.category_id = toStableUuid(String(payload.category_id));
    }
    if ('video_id' in payload && payload.video_id) {
      payload.video_id = toStableUuid(String(payload.video_id));
    }
    if ('page_id' in payload && payload.page_id) {
      const slug = String(payload.page_id).replace(/^page-/, '');
      const { data: pg } = await supabase.from('pages').select('id').eq('slug', slug).maybeSingle();
      payload.page_id = pg?.id || toStableUuid(String(payload.page_id));
    }
    const { error } = await supabase.from(table).upsert(payload).select('*').single();
    if (error) throw error;
    await loadCmsSnapshot();
    return;
  }

  return withDemoWrite(async () => {
    const snap = await loadCmsSnapshot();
    const list = [...(snap[table] as Array<{ id: string }>)];
    const row = item as { id: string };
    const idx = list.findIndex((r) => r.id === row.id);
    if (idx >= 0) {
      list[idx] = row;
    } else {
      list.push(row);
    }
    await saveDemoSnapshot(
      appendAudit(
        { ...snap, [table]: list },
        actorEmail,
        idx >= 0 ? `update_${table}` : `create_${table}`,
        table,
        row.id,
        `${idx >= 0 ? 'Updated' : 'Created'} ${table} item (${row.id})`
      )
    );
  });
}

export async function deleteCollectionItem<K extends CollectionKey>(
  table: K,
  id: string,
  actorEmail = 'admin'
): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await ensureSupabaseBaselineSeeded(supabase);
    const targetId = toStableUuid(id) || id;
    const { error } = await supabase.from(table).delete().eq('id', targetId);
    if (error) throw error;
    await loadCmsSnapshot();
    return;
  }

  return withDemoWrite(async () => {
    const snap = await loadCmsSnapshot();
    const nextList = (snap[table] as Array<{ id: string }>).filter((r) => r.id !== id);
    let nextSnap: CmsSnapshot = { ...snap, [table]: nextList };
    if (table === 'skill_categories') {
      nextSnap.skills = nextSnap.skills.map((s) => (s.category_id === id ? { ...s, category_id: null } : s));
    }
    if (table === 'work_categories') {
      nextSnap.works = nextSnap.works.map((w) => (w.category_id === id ? { ...w, category_id: null } : w));
    }

    await saveDemoSnapshot(
      appendAudit(nextSnap, actorEmail, `delete_${table}`, table, id, `Deleted ${table} item (${id})`)
    );
  });
}

export async function reorderCollection<K extends CollectionKey>(
  table: K,
  orderedIds: string[],
  actorEmail = 'admin'
): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await ensureSupabaseBaselineSeeded(supabase);
    await Promise.all(
      orderedIds.map((id, idx) =>
        supabase
          .from(table)
          .update({ sort_order: idx })
          .eq('id', toStableUuid(id) || id)
      )
    );
    await loadCmsSnapshot();
    return;
  }

  return withDemoWrite(async () => {
    const snap = await loadCmsSnapshot();
    const rank = new Map(orderedIds.map((id, i) => [id, i]));
    const nextList = [...(snap[table] as Array<{ id: string; sort_order?: number }>)].map((item) =>
      rank.has(item.id) ? { ...item, sort_order: rank.get(item.id)! } : item
    );
    nextList.sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
    await saveDemoSnapshot(
      appendAudit(
        { ...snap, [table]: nextList },
        actorEmail,
        `reorder_${table}`,
        table,
        'batch',
        `Reordered ${table}`
      )
    );
  });
}

export async function submitContactMessage(payload: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  body: string;
}): Promise<MessageItem> {
  const clean: MessageItem = {
    id: `msg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    name: sanitizePlainText(payload.name, 120),
    email: sanitizePlainText(payload.email, 160),
    phone: sanitizePlainText(payload.phone || '', 40),
    subject: sanitizePlainText(payload.subject || 'Portfolio Inquiry', 160),
    body: sanitizePlainText(payload.body, 3000),
    read: false,
    source: 'contact_form',
    created_at: new Date().toISOString(),
  };
  if (!clean.name || !clean.email || !clean.body) {
    throw new Error('Name, email, and message are required.');
  }

  const supabase = getSupabaseClient();
  if (supabase) {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        name: clean.name,
        email: clean.email,
        phone: clean.phone,
        subject: clean.subject,
        body: clean.body,
        source: clean.source,
      })
      .select('*')
      .single();
    if (error) throw error;
    return data as MessageItem;
  }

  const snap = await loadCmsSnapshot();
  await saveDemoSnapshot({ ...snap, messages: [clean, ...snap.messages] });
  return clean;
}

// ---------------- Backup Export & Import ----------------

export async function exportCmsJson(): Promise<string> {
  const snap = await loadCmsSnapshot();
  return JSON.stringify(snap, null, 2);
}

export async function importCmsJson(rawJson: string, actorEmail = 'admin'): Promise<CmsSnapshot> {
  const parsed = JSON.parse(rawJson) as Partial<CmsSnapshot>;
  if (!parsed || typeof parsed !== 'object' || !parsed.site_settings) {
    throw new Error('Invalid CMS backup JSON structure.');
  }

  const restored = mergeWithDefaults(parsed);

  const supabase = getSupabaseClient();
  if (supabase) {
    await supabase.from('site_settings').upsert({ ...restored.site_settings, id: 'main' });
    const tables: CollectionKey[] = [
      'videos',
      'skill_categories',
      'skills',
      'work_categories',
      'works',
      'packages',
      'testimonials',
      'about_blocks',
      'stats',
      'social_links',
      'pages',
      'sections',
    ] as unknown as CollectionKey[];

    for (const t of tables) {
      const rows = (restored as any)[t];
      if (Array.isArray(rows) && rows.length > 0) {
        await supabase.from(t).upsert(rows);
      }
    }
    return loadCmsSnapshot();
  }

  return saveDemoSnapshot(
    appendAudit(restored, actorEmail, 'import_backup', 'system', 'snapshot', 'Restored CMS snapshot from JSON backup')
  );
}
