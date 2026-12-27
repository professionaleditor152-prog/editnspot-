import { useMemo, useState } from 'react';
import {
  deleteCollectionItem,
  newCmsUuid,
  saveSiteSettings,
  uploadVideoToWistia,
  pollVideoStatus,
  uploadWebPImage,
  upsertCollectionItem,
  importExistingWistiaVideo,
} from '../cmsStore';
import { DEFAULT_PLAYER_CONFIG } from '../defaults';
import type {
  AboutBlock,
  AspectRatio,
  CmsSnapshot,
  CmsTestimonial,
  PlayerConfig,
  SiteSettings,
  SkillItem,
  SocialLink,
  StatItem,
  WorkCategory,
  WorkItem,
} from '../types';
import VideoPlayer from '../VideoPlayer';

interface Props {
  snapshot: CmsSnapshot;
  actorEmail: string;
  showToast: (type: 'success' | 'error', msg: string) => void;
}

const SWATCHES = ['#E8C547', '#F3B562', '#34D399', '#60A5FA', '#F472B6', '#F2ECE2'];

function makeId(_prefix: string) {
  return newCmsUuid();
}

function formatDur(sec?: number) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  if (!s) return '0:30';
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export default function VisualSiteEditor({ snapshot, actorEmail, showToast }: Props) {
  // Local editable mirrors for inline top/bottom forms
  const [heroDraft, setHeroDraft] = useState<SiteSettings>(() => snapshot.site_settings);
  const [savingSection, setSavingSection] = useState<string | null>(null);

  // Category & 4-video slot state (mirrors EditNSpot on the live website)
  const sortedWorkCats = useMemo(
    () => [...snapshot.work_categories].sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.work_categories]
  );
  const [activeCatId, setActiveCatId] = useState(() => sortedWorkCats[0]?.id || 'cat-social-media-reels');
  const [newCatName, setNewCatName] = useState('');

  const videoMap = useMemo(() => new Map(snapshot.videos.map((v) => [v.id, v])), [snapshot.videos]);

  const activeCategory = useMemo(
    () => sortedWorkCats.find((c) => c.id === activeCatId) || sortedWorkCats[0] || null,
    [sortedWorkCats, activeCatId]
  );

  // Build exact 4 slots matching EditNSpot.jsx on the live website
  const categorySlots = useMemo(() => {
    const existing = activeCategory
      ? [...snapshot.works]
          .filter((w) => w.category_id === activeCategory.id)
          .sort((a, b) => a.sort_order - b.sort_order)
      : [];
    const readyPool = snapshot.videos.filter((v) => v.published && v.status === 'ready');
    const slots: Array<{ slotIdx: number; isReal: boolean; work: WorkItem }> = [];
    const count = Math.max(4, existing.length);

    for (let i = 0; i < count; i++) {
      if (existing[i]) {
        slots.push({ slotIdx: i, isReal: true, work: existing[i] });
      } else {
        const poolVid = readyPool.length > 0 ? readyPool[i % readyPool.length] : null;
        slots.push({
          slotIdx: i,
          isReal: false,
          work: {
            id: `${activeCategory?.id || 'cat'}-slot-${i + 1}`,
            category_id: activeCategory?.id || null,
            title: `${activeCategory?.name || 'Portfolio'} · Reel ${i + 1}`,
            client_name: '',
            description: '',
            video_id: poolVid?.id || null,
            custom_thumbnail_url: '',
            vertical: activeCategory?.vertical !== false,
            aspect_ratio: activeCategory?.vertical === false ? '16:9' : '9:16',
            player_config: {},
            featured: true,
            published: true,
            sort_order: i,
          },
        });
      }
    }
    return slots;
  }, [snapshot.works, snapshot.videos, activeCategory]);

  // Easy Video Slot Customizer Modal state (for Work slots & Testimonials)
  const [slotEditor, setSlotEditor] = useState<{
    mode: 'work' | 'testimonial' | 'hero';
    slotIdx?: number;
    work?: WorkItem;
    testimonial?: CmsTestimonial;
    sourceTab: 'library' | 'upload' | 'url';
    title: string;
    subtitle: string;
    quote: string;
    videoId: string | null;
    customThumb: string;
    aspectRatio: AspectRatio;
    playerColor: string;
    autoplay: boolean;
    loop: boolean;
    controlsVisible: boolean;
    urlInput: string;
    uploadingPct: number | null;
  } | null>(null);

  // Inline modals for stat, skill, experience, social
  const [editingStat, setEditingStat] = useState<StatItem | null>(null);
  const [editingSkill, setEditingSkill] = useState<SkillItem | null>(null);
  const [editingExp, setEditingExp] = useState<AboutBlock | null>(null);
  const [editingSocial, setEditingSocial] = useState<SocialLink | null>(null);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openWorkSlotCustomizer = (slotIdx: number, work: WorkItem) => {
    const vid = work.video_id ? videoMap.get(work.video_id) : null;
    const mergedCfg: PlayerConfig = {
      ...DEFAULT_PLAYER_CONFIG,
      ...(snapshot.site_settings.global_player_config || {}),
      ...(vid?.player_config || {}),
      ...(work.player_config || {}),
    };
    setSlotEditor({
      mode: 'work',
      slotIdx,
      work,
      sourceTab: 'library',
      title: work.title,
      subtitle: work.client_name || '',
      quote: work.description || '',
      videoId: work.video_id || null,
      customThumb: work.custom_thumbnail_url || '',
      aspectRatio: work.aspect_ratio || (work.vertical ? '9:16' : '16:9'),
      playerColor: mergedCfg.playerColor,
      autoplay: mergedCfg.autoplay,
      loop: mergedCfg.loop,
      controlsVisible: mergedCfg.controlsVisible,
      urlInput: '',
      uploadingPct: null,
    });
  };

  const openTestimonialCustomizer = (t?: CmsTestimonial) => {
    const target: CmsTestimonial = t || {
      id: makeId('test'),
      client_name: '',
      client_role: '',
      brand: '',
      quote: '',
      video_id: snapshot.videos[0]?.id || null,
      video_type: 'upload',
      video_url: '',
      thumbnail_url: snapshot.videos[0]?.thumbnail_url || '',
      year: new Date().getFullYear(),
      rating: 5,
      featured: false,
      published: true,
      sort_order: snapshot.testimonials.length,
      player_config: {},
      created_at: new Date().toISOString(),
    };
    const vid = target.video_id ? videoMap.get(target.video_id) : null;
    const mergedCfg: PlayerConfig = {
      ...DEFAULT_PLAYER_CONFIG,
      ...(snapshot.site_settings.global_player_config || {}),
      ...(vid?.player_config || {}),
      ...(target.player_config || {}),
    };
    setSlotEditor({
      mode: 'testimonial',
      testimonial: target,
      sourceTab: 'library',
      title: target.client_name,
      subtitle: target.brand || target.client_role || '',
      quote: target.quote || '',
      videoId: target.video_id || null,
      customThumb: target.thumbnail_url || '',
      aspectRatio: '3:4',
      playerColor: mergedCfg.playerColor,
      autoplay: mergedCfg.autoplay,
      loop: mergedCfg.loop,
      controlsVisible: mergedCfg.controlsVisible,
      urlInput: target.video_url || '',
      uploadingPct: null,
    });
  };

  const handleModalFileUpload = async (file: File | undefined) => {
    if (!file || !slotEditor) return;
    setSlotEditor((prev) => (prev ? { ...prev, uploadingPct: 5 } : prev));
    try {
      const uploaded = await uploadVideoToWistia(
        { file, name: slotEditor.title || file.name.replace(/\.[^.]+$/, '') },
        (pct) => setSlotEditor((prev) => (prev ? { ...prev, uploadingPct: pct } : prev)),
        undefined,
        actorEmail
      );
      await pollVideoStatus(uploaded.id);
      setSlotEditor((prev) =>
        prev
          ? {
              ...prev,
              videoId: uploaded.id,
              customThumb: prev.customThumb || uploaded.thumbnail_url || '',
              uploadingPct: null,
              sourceTab: 'library',
            }
          : prev
      );
      showToast('success', `Uploaded "${uploaded.title}" and selected it for this slot.`);
    } catch (err: any) {
      setSlotEditor((prev) => (prev ? { ...prev, uploadingPct: null } : prev));
      showToast('error', err?.message || 'Upload failed.');
    }
  };

  const handleModalUrlAttach = async () => {
    if (!slotEditor) return;
    const raw = slotEditor.urlInput.trim();
    if (!/^https?:\/\//i.test(raw)) {
      return showToast('error', 'Paste a valid http(s) YouTube, Vimeo, or video link.');
    }
    try {
      const imported = await importExistingWistiaVideo(
        {
          wistia_hashed_id: `ext_${Date.now().toString(36)}`,
          title: slotEditor.title || 'Linked Video',
          external_url: raw,
          thumbnail_url: slotEditor.customThumb || '',
        },
        actorEmail
      );
      setSlotEditor((prev) => (prev ? { ...prev, videoId: imported.id, sourceTab: 'library' } : prev));
      showToast('success', 'Video URL attached and ready to save.');
    } catch (err: any) {
      showToast('error', err?.message || 'Could not attach URL.');
    }
  };

  const saveSlotEditor = async () => {
    if (!slotEditor) return;
    const playerConfig: Partial<PlayerConfig> = {
      aspectRatio: slotEditor.aspectRatio,
      playerColor: slotEditor.playerColor,
      autoplay: slotEditor.autoplay,
      muted: Boolean(slotEditor.autoplay),
      loop: slotEditor.loop,
      controlsVisible: slotEditor.controlsVisible,
    };

    if (slotEditor.mode === 'work' && slotEditor.work) {
      if (!slotEditor.title.trim()) return showToast('error', 'Please enter a card title.');
      // If user edited a padded slot (say slot 3), materialize real WorkItems for any earlier padded slots too
      // so the website keeps exact 01..04 slot positions!
      const targetIdx = slotEditor.slotIdx ?? 0;
      for (const s of categorySlots) {
        if (s.slotIdx < targetIdx && !s.isReal) {
          await upsertCollectionItem(
            'works',
            { ...s.work, id: makeId('work'), sort_order: s.slotIdx },
            actorEmail
          );
        }
      }
      const savedWork: WorkItem = {
        ...slotEditor.work,
        id: slotEditor.work.id.includes('-slot-') ? makeId('work') : slotEditor.work.id,
        category_id: activeCategory?.id || slotEditor.work.category_id,
        title: slotEditor.title.trim(),
        client_name: slotEditor.subtitle.trim(),
        description: slotEditor.quote.trim(),
        video_id: slotEditor.videoId,
        custom_thumbnail_url: slotEditor.customThumb,
        aspect_ratio: slotEditor.aspectRatio,
        vertical: slotEditor.aspectRatio === '9:16' || slotEditor.aspectRatio === '3:4',
        player_config: playerConfig,
        published: true,
        sort_order: targetIdx,
      };
      await upsertCollectionItem('works', savedWork, actorEmail);
      setSlotEditor(null);
      showToast('success', `Saved Slot ${String(targetIdx + 1).padStart(2, '0')} on the website.`);
      return;
    }

    if (slotEditor.mode === 'testimonial' && slotEditor.testimonial) {
      if (!slotEditor.title.trim()) return showToast('error', 'Client name is required.');
      const vid = slotEditor.videoId ? videoMap.get(slotEditor.videoId) : null;
      const savedTest: CmsTestimonial = {
        ...slotEditor.testimonial,
        client_name: slotEditor.title.trim(),
        brand: slotEditor.subtitle.trim() || null,
        quote: slotEditor.quote.trim() || null,
        video_id: slotEditor.videoId,
        thumbnail_url: slotEditor.customThumb || vid?.custom_thumbnail_url || vid?.thumbnail_url || '',
        player_config: playerConfig,
        published: true,
      };
      await upsertCollectionItem('testimonials', savedTest, actorEmail);
      setSlotEditor(null);
      showToast('success', `Saved testimonial for "${savedTest.client_name}".`);
    }
  };

  const sortedStats = [...snapshot.stats].sort((a, b) => a.sort_order - b.sort_order);
  const sortedSkills = [...snapshot.skills].sort((a, b) => a.sort_order - b.sort_order);
  const sortedAbout = [...snapshot.about_blocks].sort((a, b) => a.sort_order - b.sort_order);
  const sortedTestimonials = [...snapshot.testimonials].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Visual Section Jumper matching exact Website order */}
      <div
        className="cms-card"
        style={{
          padding: '12px 16px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          background: 'linear-gradient(135deg, rgba(243,181,98,0.12), rgba(31,27,38,0.96))',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
          <span className="cms-label" style={{ marginRight: '6px', color: 'var(--cms-gold)' }}>
            Website Sections:
          </span>
          {[
            ['ve-edit-hero', '1. Hero'],
            ['ve-edit-stats', '2. Numbers'],
            ['ve-edit-portfolio', '3. Portfolio (4 Videos)'],
            ['ve-edit-skills', '4. Experience & Skills'],
            ['ve-edit-testimonials', '5. Testimonials'],
            ['ve-edit-contact', '6. Contact & Links'],
          ].map(([id, label]) => (
            <button key={id} type="button" className="cms-btn cms-btn-sm" onClick={() => jumpTo(id)}>
              {label}
            </button>
          ))}
        </div>
        <a className="cms-btn cms-btn-sm cms-btn-primary" href="http://localhost:5173/" target="_blank" rel="noopener noreferrer">
          Open Live Website ↗
        </a>
      </div>

      {/* 1. HERO SECTION */}
      <section id="ve-edit-hero" className="cms-card">
        <div className="cms-card-head">
          <div>
            <div className="cms-label">Section 1 · Top of Website</div>
            <h2 className="cms-card-title" style={{ fontSize: '15px', marginTop: '2px' }}>
              Hero Banner &amp; Buttons
            </h2>
          </div>
          <button
            type="button"
            className="cms-btn cms-btn-primary"
            disabled={savingSection === 'hero'}
            onClick={async () => {
              setSavingSection('hero');
              try {
                await saveSiteSettings(
                  {
                    hero_eyebrow: heroDraft.hero_eyebrow,
                    hero_title_html: heroDraft.hero_title_html,
                    hero_sub: heroDraft.hero_sub,
                    hero_btn1: heroDraft.hero_btn1,
                    hero_btn2: heroDraft.hero_btn2,
                    logo_url: heroDraft.logo_url,
                    hero_video_id: heroDraft.hero_video_id,
                  },
                  actorEmail
                );
                showToast('success', 'Hero section updated on website.');
              } finally {
                setSavingSection(null);
              }
            }}
          >
            {savingSection === 'hero' ? 'Saving…' : 'Save Hero Section'}
          </button>
        </div>

        <div className="cms-grid-2">
          <div>
            <div className="cms-field">
              <label className="cms-label">Small Top Label (Eyebrow)</label>
              <input className="cms-input" value={heroDraft.hero_eyebrow} onChange={(e) => setHeroDraft({ ...heroDraft, hero_eyebrow: e.target.value })} />
            </div>
            <div className="cms-field">
              <label className="cms-label">Main Headline (use &lt;em&gt;word&lt;/em&gt; for gold text)</label>
              <input className="cms-input" value={heroDraft.hero_title_html} onChange={(e) => setHeroDraft({ ...heroDraft, hero_title_html: e.target.value })} />
            </div>
            <div className="cms-field">
              <label className="cms-label">Subtitle Sentence</label>
              <textarea className="cms-textarea" rows={2} value={heroDraft.hero_sub} onChange={(e) => setHeroDraft({ ...heroDraft, hero_sub: e.target.value })} />
            </div>
          </div>

          <div>
            <div className="cms-grid-2">
              <div className="cms-field">
                <label className="cms-label">Primary Button Text</label>
                <input className="cms-input" value={heroDraft.hero_btn1} onChange={(e) => setHeroDraft({ ...heroDraft, hero_btn1: e.target.value })} />
              </div>
              <div className="cms-field">
                <label className="cms-label">Secondary Button Text</label>
                <input className="cms-input" value={heroDraft.hero_btn2} onChange={(e) => setHeroDraft({ ...heroDraft, hero_btn2: e.target.value })} />
              </div>
            </div>

            <div className="cms-field">
              <label className="cms-label">Profile Photo</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {heroDraft.logo_url && (
                  <img src={heroDraft.logo_url} alt="Profile" style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--cms-gold)' }} />
                )}
                <input className="cms-input" value={heroDraft.logo_url} onChange={(e) => setHeroDraft({ ...heroDraft, logo_url: e.target.value })} />
                <label className="cms-btn cms-btn-sm">
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const asset = await uploadWebPImage(f, { maxWidth: 600, maxHeight: 600 }, actorEmail);
                      setHeroDraft({ ...heroDraft, logo_url: asset.url });
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="cms-field">
              <label className="cms-label">Optional Hero Video (leave None to keep clean portrait hero)</label>
              <select
                className="cms-select"
                value={heroDraft.hero_video_id || ''}
                onChange={(e) => setHeroDraft({ ...heroDraft, hero_video_id: e.target.value || null })}
              >
                <option value="">None (Clean Hero)</option>
                {snapshot.videos.map((v) => (
                  <option key={v.id} value={v.id}>{v.title}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT NUMBERS STRIP */}
      <section id="ve-edit-stats" className="cms-card">
        <div className="cms-card-head">
          <div>
            <div className="cms-label">Section 2 · Stats Strip</div>
            <h2 className="cms-card-title" style={{ fontSize: '15px', marginTop: '2px' }}>
              Key Numbers ({sortedStats.length})
            </h2>
          </div>
          <button
            type="button"
            className="cms-btn cms-btn-sm"
            onClick={() =>
              setEditingStat({ id: makeId('stat'), value: 100, suffix: '+', label: 'New Stat', published: true, sort_order: sortedStats.length })
            }
          >
            + Add Number
          </button>
        </div>
        <div className="cms-grid-3">
          {sortedStats.map((st) => (
            <div key={st.id} className="cms-row">
              <div>
                <div style={{ fontFamily: 'Oswald, sans-serif', fontSize: '22px', color: 'var(--cms-gold)' }}>
                  {st.value}{st.suffix}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{st.label}</div>
              </div>
              <button type="button" className="cms-btn cms-btn-sm" onClick={() => setEditingStat(st)}>
                Edit
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ENTIRE PORTFOLIO — EXACT CATEGORY TABS + 4 VIDEO SLOTS */}
      <section id="ve-edit-portfolio" className="cms-card" style={{ borderColor: 'rgba(243,181,98,0.35)' }}>
        <div className="cms-card-head">
          <div>
            <div className="cms-label">Section 3 · Entire Portfolio (Matches Website 1:1)</div>
            <h2 className="cms-card-title" style={{ fontSize: '16px', marginTop: '2px' }}>
              Pick a Category &amp; Click Any of the 4 Videos to Customize
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <input
              className="cms-input"
              placeholder="New category name..."
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              style={{ maxWidth: '170px' }}
            />
            <button
              type="button"
              className="cms-btn cms-btn-sm cms-btn-primary"
              onClick={async () => {
                const name = newCatName.trim();
                if (!name) return;
                const cat: WorkCategory = {
                  id: makeId('wcat'),
                  name,
                  slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
                  vertical: true,
                  featured: false,
                  published: true,
                  sort_order: sortedWorkCats.length,
                };
                await upsertCollectionItem('work_categories', cat, actorEmail);
                setActiveCatId(cat.id);
                setNewCatName('');
                showToast('success', `Category "${name}" added.`);
              }}
            >
              + Add Category
            </button>
          </div>
        </div>

        {/* Category Pills exactly like on the website */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
          {sortedWorkCats.map((cat) => {
            const active = cat.id === activeCategory?.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`cms-btn cms-btn-sm ${active ? 'cms-btn-primary' : ''}`}
                style={{ borderRadius: '999px' }}
                onClick={() => setActiveCatId(cat.id)}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Exact 4-Card Visual Preview Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '14px' }}>
          {categorySlots.map(({ slotIdx, work }) => {
            const vid = work.video_id ? videoMap.get(work.video_id) : null;
            const thumb = work.custom_thumbnail_url || vid?.custom_thumbnail_url || vid?.thumbnail_url || '';
            const numLabel = String(slotIdx + 1).padStart(2, '0');
            return (
              <div
                key={`${work.id}-${slotIdx}`}
                style={{
                  borderRadius: '14px',
                  border: '1px solid var(--cms-border)',
                  background: '#120f17',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    aspectRatio: '9 / 16',
                    background: '#1b1722',
                    overflow: 'hidden',
                  }}
                >
                  {thumb && (
                    <img
                      src={thumb}
                      alt={work.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  )}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.18) 55%, transparent 100%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      right: '10px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '11px',
                      fontWeight: 600,
                    }}
                  >
                    <span>{numLabel} | {work.vertical === false ? 'VIDEO' : 'REEL'}</span>
                    <span className="cms-pill" style={{ background: 'rgba(10,10,10,0.75)', color: '#fff' }}>
                      ● HD
                    </span>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: '10px',
                      right: '10px',
                      bottom: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--cms-gold)', marginBottom: '3px' }}>
                      <span>{(activeCategory?.name || 'REELS').toUpperCase()}</span>
                      <span>{formatDur(vid?.duration)}</span>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '13px', lineHeight: 1.3 }}>{work.title}</div>
                  </div>
                </div>

                <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--cms-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    Video: {vid?.title || 'Select / Upload Video'}
                  </div>
                  <button
                    type="button"
                    className="cms-btn cms-btn-primary"
                    style={{ width: '100%' }}
                    onClick={() => openWorkSlotCustomizer(slotIdx, work)}
                  >
                    Change / Customize Video {numLabel}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. EXPERIENCE & SKILLS */}
      <section id="ve-edit-skills" className="cms-card">
        <div className="cms-card-head">
          <div>
            <div className="cms-label">Section 4 · Experience &amp; Core Craft</div>
            <h2 className="cms-card-title" style={{ fontSize: '15px', marginTop: '2px' }}>
              Work Experience &amp; Skills
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="cms-btn cms-btn-sm"
              onClick={() =>
                setEditingExp({
                  id: makeId('exp'),
                  kind: 'experience',
                  role: '',
                  company: '',
                  dates: '2025–Present',
                  summary: '',
                  bullets: [],
                  tools: [],
                  image_url: '',
                  video_id: null,
                  published: true,
                  sort_order: sortedAbout.length,
                })
              }
            >
              + Add Experience
            </button>
            <button
              type="button"
              className="cms-btn cms-btn-sm cms-btn-primary"
              onClick={() =>
                setEditingSkill({
                  id: makeId('skill'),
                  category_id: snapshot.skill_categories[0]?.id || null,
                  name: '',
                  level: '95%',
                  description: '',
                  icon: '🎬',
                  video_id: null,
                  tags: [],
                  featured: false,
                  published: true,
                  sort_order: sortedSkills.length,
                })
              }
            >
              + Add Skill
            </button>
          </div>
        </div>

        <div className="cms-grid-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="cms-label">Timeline Entries</div>
            {sortedAbout.map((ab) => (
              <div key={ab.id} className="cms-row">
                <div>
                  <strong>{ab.role}</strong>
                  <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{ab.dates} {ab.company ? `· ${ab.company}` : ''}</div>
                </div>
                <button type="button" className="cms-btn cms-btn-sm" onClick={() => setEditingExp(ab)}>Edit</button>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="cms-label">Skill Bars</div>
            {sortedSkills.map((sk) => (
              <div key={sk.id} className="cms-row">
                <div>
                  <strong>{sk.icon} {sk.name}</strong> <span style={{ color: 'var(--cms-gold)' }}>({sk.level})</span>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button type="button" className="cms-btn cms-btn-sm" onClick={() => setEditingSkill(sk)}>Edit</button>
                  <button
                    type="button"
                    className="cms-btn cms-btn-sm cms-btn-danger"
                    onClick={() => {
                      if (window.confirm(`Delete "${sk.name}"?`)) void deleteCollectionItem('skills', sk.id, actorEmail);
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS (3D HALL ITEMS) */}
      <section id="ve-edit-testimonials" className="cms-card">
        <div className="cms-card-head">
          <div>
            <div className="cms-label">Section 5 · 3D Testimonial Hall</div>
            <h2 className="cms-card-title" style={{ fontSize: '15px', marginTop: '2px' }}>
              Client Testimonial Frames ({sortedTestimonials.length})
            </h2>
          </div>
          <button type="button" className="cms-btn cms-btn-primary" onClick={() => openTestimonialCustomizer()}>
            + Add Client Video
          </button>
        </div>

        <div className="cms-grid-3">
          {sortedTestimonials.map((t) => {
            const vid = t.video_id ? videoMap.get(t.video_id) : null;
            const thumb = t.thumbnail_url || vid?.custom_thumbnail_url || vid?.thumbnail_url || '';
            return (
              <div key={t.id} className="cms-card" style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  {thumb && (
                    <img src={thumb} alt={t.client_name} style={{ width: '48px', height: '64px', objectFit: 'cover', borderRadius: '6px', border: '2px solid #B8893E' }} />
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600 }}>{t.client_name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{t.brand || t.client_role}</div>
                    <div style={{ fontSize: '11px', color: 'var(--cms-gold)' }}>{vid ? vid.title : 'External Video'}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button type="button" className="cms-btn cms-btn-sm cms-btn-primary" style={{ flex: 1 }} onClick={() => openTestimonialCustomizer(t)}>
                    Change Video / Edit
                  </button>
                  <button
                    type="button"
                    className="cms-btn cms-btn-sm cms-btn-danger"
                    onClick={() => {
                      if (window.confirm(`Delete "${t.client_name}"?`)) void deleteCollectionItem('testimonials', t.id, actorEmail);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. CONTACT & SOCIAL LINKS */}
      <section id="ve-edit-contact" className="cms-card">
        <div className="cms-card-head">
          <div>
            <div className="cms-label">Section 6 · Bottom CTA &amp; Social Connect</div>
            <h2 className="cms-card-title" style={{ fontSize: '15px', marginTop: '2px' }}>
              WhatsApp, Phone, Email &amp; Social Profiles
            </h2>
          </div>
          <button
            type="button"
            className="cms-btn cms-btn-primary"
            disabled={savingSection === 'contact'}
            onClick={async () => {
              setSavingSection('contact');
              try {
                await saveSiteSettings(
                  {
                    cta_eyebrow: heroDraft.cta_eyebrow,
                    cta_title: heroDraft.cta_title,
                    cta_sub: heroDraft.cta_sub,
                    whatsapp: heroDraft.whatsapp,
                    phone: heroDraft.phone,
                    email: heroDraft.email,
                    whatsapp_text: heroDraft.whatsapp_text,
                  },
                  actorEmail
                );
                showToast('success', 'Contact info updated on website.');
              } finally {
                setSavingSection(null);
              }
            }}
          >
            {savingSection === 'contact' ? 'Saving…' : 'Save Contact Details'}
          </button>
        </div>

        <div className="cms-grid-2">
          <div>
            <div className="cms-field"><label className="cms-label">CTA Headline</label><input className="cms-input" value={heroDraft.cta_title} onChange={(e) => setHeroDraft({ ...heroDraft, cta_title: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">CTA Subtext</label><input className="cms-input" value={heroDraft.cta_sub} onChange={(e) => setHeroDraft({ ...heroDraft, cta_sub: e.target.value })} /></div>
            <div className="cms-grid-2">
              <div className="cms-field"><label className="cms-label">WhatsApp Number</label><input className="cms-input" value={heroDraft.whatsapp} onChange={(e) => setHeroDraft({ ...heroDraft, whatsapp: e.target.value })} /></div>
              <div className="cms-field"><label className="cms-label">Email</label><input className="cms-input" value={heroDraft.email} onChange={(e) => setHeroDraft({ ...heroDraft, email: e.target.value })} /></div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="cms-label">Social Connect Links</div>
            {snapshot.social_links.map((s) => (
              <div key={s.id} className="cms-row" style={{ padding: '8px 12px' }}>
                <div style={{ minWidth: 0 }}>
                  <strong>{s.platform}</strong> · <span style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{s.label}</span>
                </div>
                <button type="button" className="cms-btn cms-btn-sm" onClick={() => setEditingSocial(s)}>Edit Link</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EASY VIDEO SLOT CUSTOMIZER MODAL */}
      {slotEditor && (
        <div className="cms-modal-backdrop" onClick={() => setSlotEditor(null)}>
          <div className="cms-modal" style={{ maxWidth: '880px' }} onClick={(e) => e.stopPropagation()}>
            <div className="cms-card-head">
              <h3 className="cms-card-title">
                {slotEditor.mode === 'work'
                  ? `Customize Portfolio Slot ${String((slotEditor.slotIdx ?? 0) + 1).padStart(2, '0')} (${activeCategory?.name || ''})`
                  : 'Customize Client Testimonial Video'}
              </h3>
              <button type="button" className="cms-btn cms-btn-sm" onClick={() => setSlotEditor(null)}>
                Close
              </button>
            </div>

            <div className="cms-grid-2">
              {/* Left: Live Player Preview */}
              <div>
                <div className="cms-label" style={{ marginBottom: '6px' }}>Live Video Preview</div>
                <div style={{ maxWidth: slotEditor.aspectRatio === '9:16' || slotEditor.aspectRatio === '3:4' ? '270px' : '100%', margin: '0 auto' }}>
                  <VideoPlayer
                    videoId={slotEditor.videoId}
                    posterUrl={slotEditor.customThumb}
                    title={slotEditor.title}
                    config={{
                      aspectRatio: slotEditor.aspectRatio,
                      playerColor: slotEditor.playerColor,
                      autoplay: slotEditor.autoplay,
                      loop: slotEditor.loop,
                      controlsVisible: slotEditor.controlsVisible,
                    }}
                    lazy={false}
                  />
                </div>
              </div>

              {/* Right: Source Switcher + Simple Controls */}
              <div>
                <div className="cms-label" style={{ marginBottom: '6px' }}>1. Choose or Upload Video</div>
                <div style={{ display: 'flex', gap: '6px', marginBottom: '10px', flexWrap: 'wrap' }}>
                  <button type="button" className={`cms-btn cms-btn-sm ${slotEditor.sourceTab === 'library' ? 'cms-btn-primary' : ''}`} onClick={() => setSlotEditor({ ...slotEditor, sourceTab: 'library' })}>
                    Pick from Library
                  </button>
                  <button type="button" className={`cms-btn cms-btn-sm ${slotEditor.sourceTab === 'upload' ? 'cms-btn-primary' : ''}`} onClick={() => setSlotEditor({ ...slotEditor, sourceTab: 'upload' })}>
                    Upload MP4
                  </button>
                  <button type="button" className={`cms-btn cms-btn-sm ${slotEditor.sourceTab === 'url' ? 'cms-btn-primary' : ''}`} onClick={() => setSlotEditor({ ...slotEditor, sourceTab: 'url' })}>
                    Paste YouTube / URL
                  </button>
                </div>

                {slotEditor.sourceTab === 'library' && (
                  <div className="cms-field">
                    <select
                      className="cms-select"
                      value={slotEditor.videoId || ''}
                      onChange={(e) => setSlotEditor({ ...slotEditor, videoId: e.target.value || null })}
                    >
                      <option value="">Select a video...</option>
                      {snapshot.videos.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.title} ({formatDur(v.duration)})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {slotEditor.sourceTab === 'upload' && (
                  <div className="cms-field">
                    <label className="cms-dropzone" style={{ padding: '14px' }}>
                      <input
                        type="file"
                        accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov"
                        style={{ display: 'none' }}
                        onChange={(e) => void handleModalFileUpload(e.target.files?.[0])}
                      />
                      {slotEditor.uploadingPct !== null
                        ? `Uploading to backend… ${slotEditor.uploadingPct}%`
                        : 'Click to pick an MP4 / WebM / MOV video file'}
                    </label>
                  </div>
                )}

                {slotEditor.sourceTab === 'url' && (
                  <div className="cms-field" style={{ display: 'flex', flexDirection: 'row', gap: '8px' }}>
                    <input
                      className="cms-input"
                      placeholder="https://www.youtube.com/watch?v=... or .mp4"
                      value={slotEditor.urlInput}
                      onChange={(e) => setSlotEditor({ ...slotEditor, urlInput: e.target.value })}
                    />
                    <button type="button" className="cms-btn cms-btn-primary" onClick={handleModalUrlAttach}>
                      Attach
                    </button>
                  </div>
                )}

                <div className="cms-label" style={{ margin: '10px 0 6px' }}>2. Website Card Info</div>
                <div className="cms-field">
                  <label className="cms-label">{slotEditor.mode === 'work' ? 'Video Title *' : 'Client Name *'}</label>
                  <input className="cms-input" value={slotEditor.title} onChange={(e) => setSlotEditor({ ...slotEditor, title: e.target.value })} />
                </div>
                <div className="cms-field">
                  <label className="cms-label">{slotEditor.mode === 'work' ? 'Client / Brand' : 'Brand / Role'}</label>
                  <input className="cms-input" value={slotEditor.subtitle} onChange={(e) => setSlotEditor({ ...slotEditor, subtitle: e.target.value })} />
                </div>
                {slotEditor.mode === 'testimonial' && (
                  <div className="cms-field">
                    <label className="cms-label">Client Quote</label>
                    <textarea className="cms-textarea" rows={2} value={slotEditor.quote} onChange={(e) => setSlotEditor({ ...slotEditor, quote: e.target.value })} />
                  </div>
                )}

                <div className="cms-label" style={{ margin: '10px 0 6px' }}>3. Easy Player Customization</div>
                <div className="cms-grid-2">
                  <div className="cms-field">
                    <label className="cms-label">Video Shape</label>
                    <select className="cms-select" value={slotEditor.aspectRatio} onChange={(e) => setSlotEditor({ ...slotEditor, aspectRatio: e.target.value as AspectRatio })}>
                      <option value="9:16">9:16 Vertical Reel</option>
                      <option value="16:9">16:9 Widescreen</option>
                      <option value="3:4">3:4 Portrait</option>
                      <option value="1:1">1:1 Square</option>
                    </select>
                  </div>
                  <div className="cms-field">
                    <label className="cms-label">Custom Thumbnail (Optional)</label>
                    <label className="cms-btn cms-btn-sm">
                      Upload Cover
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const asset = await uploadWebPImage(f, { bucket: 'thumbnails' }, actorEmail);
                          setSlotEditor({ ...slotEditor, customThumb: asset.url });
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="cms-field">
                  <label className="cms-label">Accent Color</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {SWATCHES.map((c) => (
                      <button
                        key={c}
                        type="button"
                        aria-label={`Color ${c}`}
                        onClick={() => setSlotEditor({ ...slotEditor, playerColor: c })}
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '999px',
                          background: c,
                          border: slotEditor.playerColor === c ? '2px solid #fff' : '1px solid rgba(255,255,255,0.2)',
                          cursor: 'pointer',
                        }}
                      />
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
                  <label style={{ fontSize: '12px' }}><input type="checkbox" checked={slotEditor.autoplay} onChange={(e) => setSlotEditor({ ...slotEditor, autoplay: e.target.checked })} /> Autoplay (Muted)</label>
                  <label style={{ fontSize: '12px' }}><input type="checkbox" checked={slotEditor.loop} onChange={(e) => setSlotEditor({ ...slotEditor, loop: e.target.checked })} /> Loop</label>
                  <label style={{ fontSize: '12px' }}><input type="checkbox" checked={slotEditor.controlsVisible} onChange={(e) => setSlotEditor({ ...slotEditor, controlsVisible: e.target.checked })} /> Show Controls</label>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                  <button type="button" className="cms-btn" onClick={() => setSlotEditor(null)}>Cancel</button>
                  <button type="button" className="cms-btn cms-btn-primary" onClick={saveSlotEditor}>
                    Save Changes to Website
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Inline Quick Modals for Stat / Skill / Experience / Social */}
      {editingStat && (
        <div className="cms-modal-backdrop" onClick={() => setEditingStat(null)}>
          <div className="cms-modal" style={{ maxWidth: '420px' }} onClick={(e) => e.stopPropagation()}>
            <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit Stat</h3>
            <div className="cms-field"><label className="cms-label">Value</label><input type="number" className="cms-input" value={editingStat.value} onChange={(e) => setEditingStat({ ...editingStat, value: Number(e.target.value) })} /></div>
            <div className="cms-field"><label className="cms-label">Suffix</label><input className="cms-input" value={editingStat.suffix} onChange={(e) => setEditingStat({ ...editingStat, suffix: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Label</label><input className="cms-input" value={editingStat.label} onChange={(e) => setEditingStat({ ...editingStat, label: e.target.value })} /></div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" className="cms-btn" onClick={() => setEditingStat(null)}>Cancel</button>
              <button type="button" className="cms-btn cms-btn-primary" onClick={async () => {
                await upsertCollectionItem('stats', editingStat, actorEmail);
                setEditingStat(null);
                showToast('success', 'Stat updated.');
              }}>Save</button>
            </div>
          </div>
        </div>
      )}

      {editingSkill && (
        <div className="cms-modal-backdrop" onClick={() => setEditingSkill(null)}>
          <div className="cms-modal" style={{ maxWidth: '460px' }} onClick={(e) => e.stopPropagation()}>
            <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit Skill</h3>
            <div className="cms-field"><label className="cms-label">Skill Name</label><input className="cms-input" value={editingSkill.name} onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Level (e.g. 96%)</label><input className="cms-input" value={editingSkill.level} onChange={(e) => setEditingSkill({ ...editingSkill, level: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Description</label><textarea className="cms-textarea" rows={2} value={editingSkill.description} onChange={(e) => setEditingSkill({ ...editingSkill, description: e.target.value })} /></div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" className="cms-btn" onClick={() => setEditingSkill(null)}>Cancel</button>
              <button type="button" className="cms-btn cms-btn-primary" onClick={async () => {
                await upsertCollectionItem('skills', editingSkill, actorEmail);
                setEditingSkill(null);
                showToast('success', 'Skill saved.');
              }}>Save</button>
            </div>
          </div>
        </div>
      )}

      {editingExp && (
        <div className="cms-modal-backdrop" onClick={() => setEditingExp(null)}>
          <div className="cms-modal" style={{ maxWidth: '480px' }} onClick={(e) => e.stopPropagation()}>
            <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit Experience</h3>
            <div className="cms-field"><label className="cms-label">Role</label><input className="cms-input" value={editingExp.role} onChange={(e) => setEditingExp({ ...editingExp, role: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Company</label><input className="cms-input" value={editingExp.company} onChange={(e) => setEditingExp({ ...editingExp, company: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Dates</label><input className="cms-input" value={editingExp.dates} onChange={(e) => setEditingExp({ ...editingExp, dates: e.target.value })} /></div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" className="cms-btn" onClick={() => setEditingExp(null)}>Cancel</button>
              <button type="button" className="cms-btn cms-btn-primary" onClick={async () => {
                await upsertCollectionItem('about_blocks', editingExp, actorEmail);
                setEditingExp(null);
                showToast('success', 'Experience updated.');
              }}>Save</button>
            </div>
          </div>
        </div>
      )}

      {editingSocial && (
        <div className="cms-modal-backdrop" onClick={() => setEditingSocial(null)}>
          <div className="cms-modal" style={{ maxWidth: '440px' }} onClick={(e) => e.stopPropagation()}>
            <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit {editingSocial.platform}</h3>
            <div className="cms-field"><label className="cms-label">Display Label</label><input className="cms-input" value={editingSocial.label} onChange={(e) => setEditingSocial({ ...editingSocial, label: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">URL</label><input className="cms-input" value={editingSocial.url} onChange={(e) => setEditingSocial({ ...editingSocial, url: e.target.value })} /></div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" className="cms-btn" onClick={() => setEditingSocial(null)}>Cancel</button>
              <button type="button" className="cms-btn cms-btn-primary" onClick={async () => {
                await upsertCollectionItem('social_links', editingSocial, actorEmail);
                setEditingSocial(null);
                showToast('success', 'Social link updated.');
              }}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
