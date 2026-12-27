import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';

export type ClientCategory =
  | 'medical'
  | 'creators'
  | 'events'
  | 'promotions'
  | 'agencies';

export interface ClientEntry {
  id: string;
  name: string;
  category: ClientCategory;
  year: number;
  logoUrl?: string;
  videos?: number;
  note?: string;
  sample?: boolean;
}

export const CLIENT_TABS: Array<{ id: ClientCategory; label: string }> = [
  { id: 'medical', label: 'Medical' },
  { id: 'creators', label: 'Content Creators' },
  { id: 'events', label: 'Events' },
  { id: 'promotions', label: 'Promotions' },
  { id: 'agencies', label: 'Agencies' },
];

export const CLIENT_YEARS = [2026, 2025, 2024, 2023] as const;

/**
 * Compact keyword-focused Client Directory seed.
 * Verified real examples:
 * - Medical: Surya Hospital (2025), Pluro Hospital (2025), Dr. Sabari (2025)
 * - Promotions: Fasa Products (2026)
 * - Agencies: Super Traffic (2025)
 * Entries marked "(Sample)" are placeholders editable here or in /admin -> Clients.
 */
export const SEED_DIRECTORY_CLIENTS: ClientEntry[] = [
  // Medical
  {
    id: 'dir-physio-2026',
    name: '@Physio (Sample)',
    category: 'medical',
    year: 2026,
    logoUrl: '/brands/clinic-2-physio.png',
    videos: 10,
    note: 'Rehab Reels · Motion Captions',
    sample: true,
  },
  {
    id: 'dir-surya-2025',
    name: 'Surya Hospital',
    category: 'medical',
    year: 2025,
    logoUrl: '/brands/clinic-1-suriya.png',
    videos: 16,
    note: 'Clinic Reels · 16/mo Retainer',
  },
  {
    id: 'dir-pluro-2025',
    name: 'Pluro Hospital',
    category: 'medical',
    year: 2025,
    logoUrl: '/brands/clinic-5.png',
    videos: 16,
    note: 'Hospital Promos · Doctor Edits',
  },
  {
    id: 'dir-sabari-2025',
    name: 'Dr. Sabari',
    category: 'medical',
    year: 2025,
    logoUrl: '/brands/clinic-4.png',
    videos: 12,
    note: 'Gynaecology · Signature Reels',
  },
  {
    id: 'dir-clinic3-2024',
    name: 'Care Clinic (Sample)',
    category: 'medical',
    year: 2024,
    logoUrl: '/brands/clinic-3.png',
    videos: 8,
    note: 'Patient Explainers · Shorts',
    sample: true,
  },
  {
    id: 'dir-wellness-2023',
    name: 'Herbal Care (Sample)',
    category: 'medical',
    year: 2023,
    logoUrl: '/brands/brand-herbal.png',
    videos: 6,
    note: 'Awareness Reels · Color Grade',
    sample: true,
  },

  // Content Creators
  {
    id: 'dir-cre1-2026',
    name: 'Creator 01 (Sample)',
    category: 'creators',
    year: 2026,
    logoUrl: '/brands/brand-creator-1.png',
    videos: 24,
    note: 'Retention Hooks · Weekly Reels',
    sample: true,
  },
  {
    id: 'dir-moto-2025',
    name: 'Life of Moto (Sample)',
    category: 'creators',
    year: 2025,
    logoUrl: '/brands/brand-life-of-moto.png',
    videos: 18,
    note: 'Speed Ramp · Auto Cuts',
    sample: true,
  },
  {
    id: 'dir-cre2-2025',
    name: 'Creator 02 (Sample)',
    category: 'creators',
    year: 2025,
    logoUrl: '/brands/brand-creator-2.png',
    videos: 15,
    note: 'YouTube Shorts · Captions',
    sample: true,
  },
  {
    id: 'dir-cre3-2024',
    name: 'Creator 03 (Sample)',
    category: 'creators',
    year: 2024,
    logoUrl: '/brands/brand-creator-3.png',
    videos: 14,
    note: 'Talking Head · B-Roll Sync',
    sample: true,
  },
  {
    id: 'dir-cre4-2024',
    name: 'Creator 04 (Sample)',
    category: 'creators',
    year: 2024,
    logoUrl: '/brands/brand-creator-4.png',
    videos: 12,
    note: 'Podcast Clips · Subtitles',
    sample: true,
  },
  {
    id: 'dir-cre5-2023',
    name: 'Creator 05 (Sample)',
    category: 'creators',
    year: 2023,
    logoUrl: '/brands/brand-creator-5.png',
    videos: 9,
    note: 'Daily Vlogs · Beat Sync',
    sample: true,
  },

  // Events
  {
    id: 'dir-akash-2026',
    name: 'Akash Events (Sample)',
    category: 'events',
    year: 2026,
    logoUrl: '/brands/brand-akash-events.png',
    videos: 12,
    note: 'Stage Reels · Same-Day Delivery',
    sample: true,
  },
  {
    id: 'dir-aero-2025',
    name: 'Aero Events (Sample)',
    category: 'events',
    year: 2025,
    logoUrl: '/brands/brand-aero-events.png',
    videos: 10,
    note: 'Launch Aftermovie · 4K Cut',
    sample: true,
  },
  {
    id: 'dir-santhosh-2025',
    name: 'Santhosh Decor (Sample)',
    category: 'events',
    year: 2025,
    logoUrl: '/brands/brand-santhosh-decorations.png',
    videos: 8,
    note: 'Stage Reveal · Speed Ramp',
    sample: true,
  },
  {
    id: 'dir-chord-2024',
    name: 'Chord Academy (Sample)',
    category: 'events',
    year: 2024,
    logoUrl: '/brands/brand-chord.png',
    videos: 8,
    note: '4K Recital Film · Colour Grade',
    sample: true,
  },
  {
    id: 'dir-erode-2023',
    name: 'Erode Photo (Sample)',
    category: 'events',
    year: 2023,
    logoUrl: '/brands/brand-erode-photography.png',
    videos: 15,
    note: 'Event Highlights · Transitions',
    sample: true,
  },
  {
    id: 'dir-onestep-2023',
    name: 'OneStep Photo (Sample)',
    category: 'events',
    year: 2023,
    logoUrl: '/brands/brand-onestep.png',
    videos: 9,
    note: 'Studio Teasers · Fast Cut',
    sample: true,
  },

  // Promotions
  {
    id: 'dir-fasa-2026',
    name: 'Fasa Products',
    category: 'promotions',
    year: 2026,
    logoUrl: '/brands/brand-fasa.png',
    videos: 10,
    note: 'Product Launch · Promo Reels',
  },
  {
    id: 'dir-madrasapattinam-2026',
    name: 'Madrasapattinam Bakery',
    category: 'promotions',
    year: 2026,
    logoUrl: '/brands/brand-madrasapattinam-bakery.png',
    videos: 6,
    note: 'Singapore · Export Testimonial',
  },
  {
    id: 'dir-abirami-2026',
    name: 'Abirami Tex (Sample)',
    category: 'promotions',
    year: 2026,
    logoUrl: '/brands/brand-abirami-tex.png',
    videos: 8,
    note: 'Retail Promos · Festive Reels',
    sample: true,
  },
  {
    id: 'dir-milan-2025',
    name: 'Milan Gifts (Sample)',
    category: 'promotions',
    year: 2025,
    logoUrl: '/brands/brand-milan-pink.png',
    videos: 14,
    note: 'Product Showcase · Ad Cuts',
    sample: true,
  },
  {
    id: 'dir-puvisha-2025',
    name: 'PuviSha Farm (Sample)',
    category: 'promotions',
    year: 2025,
    logoUrl: '/brands/brand-puvisha.png',
    videos: 10,
    note: 'Brand Commercial · Reels',
    sample: true,
  },
  {
    id: 'dir-tiny-2024',
    name: 'Tiny Wine (Sample)',
    category: 'promotions',
    year: 2024,
    logoUrl: '/brands/brand-tiny-wine.png',
    videos: 9,
    note: 'Shop Promo · Kinetic Text',
    sample: true,
  },
  {
    id: 'dir-shoot-2023',
    name: 'ShootNSpot (Sample)',
    category: 'promotions',
    year: 2023,
    logoUrl: '/brands/brand-shootnspot.png',
    videos: 11,
    note: 'Studio Promo · Motion Graphics',
    sample: true,
  },

  // Agencies
  {
    id: 'dir-adsladder-2026',
    name: 'Ads Ladder (Sample)',
    category: 'agencies',
    year: 2026,
    logoUrl: '/brands/brand-ads-ladder.png',
    videos: 20,
    note: 'Ad Creatives · Hook Variants',
    sample: true,
  },
  {
    id: 'dir-supertraffic-2025',
    name: 'Super Traffic',
    category: 'agencies',
    year: 2025,
    videos: 50,
    note: 'Agency Retainer · Commercial Ads',
  },
  {
    id: 'dir-bandco-2024',
    name: 'B & Co. (Sample)',
    category: 'agencies',
    year: 2024,
    logoUrl: '/brands/brand-b-and-co.png',
    videos: 12,
    note: 'Brand Campaigns · Title Design',
    sample: true,
  },
  {
    id: 'dir-twings-2023',
    name: 'TWINGS (Sample)',
    category: 'agencies',
    year: 2023,
    logoUrl: '/brands/brand-twings.png',
    videos: 8,
    note: 'White-Label · Social Edits',
    sample: true,
  },
];

const LS_KEY = 'ne_directory_clients_v1';
const EVENT_NAME = 'ne-directory-clients-updated';

export async function syncDirectoryClientsFromSupabase(): Promise<ClientEntry[]> {
  const supabase = getSupabaseClient();
  if (!supabase || !isSupabaseConfigured) return loadDirectoryClients();
  try {
    const { data, error } = await supabase
      .from('clients')
      .select('*')
      .order('year', { ascending: false })
      .order('sort_order', { ascending: true });
    if (!error && Array.isArray(data) && data.length > 0) {
      const mapped: ClientEntry[] = data.map((row: any) => ({
        id: row.id,
        name: row.name,
        category: row.category,
        year: Number(row.year) || 2025,
        logoUrl: row.logo_url || undefined,
        videos: row.videos != null ? Number(row.videos) : undefined,
        note: row.note || undefined,
        sample: Boolean(row.sample),
      }));
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(LS_KEY, JSON.stringify(mapped));
        } catch {}
        window.dispatchEvent(new CustomEvent(EVENT_NAME));
      }
      return mapped;
    }
  } catch {
    // fallback cleanly if table is not created yet
  }
  return loadDirectoryClients();
}

export function loadDirectoryClients(): ClientEntry[] {
  if (typeof window === 'undefined') return SEED_DIRECTORY_CLIENTS;
  try {
    const raw = window.localStorage.getItem(LS_KEY);
    if (!raw) return SEED_DIRECTORY_CLIENTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // fallback to seed
  }
  return SEED_DIRECTORY_CLIENTS;
}

export function saveDirectoryClients(next: ClientEntry[]): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(LS_KEY, JSON.stringify(next));
    } catch {
      // ignore quota
    }
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  }

  const supabase = getSupabaseClient();
  if (supabase && isSupabaseConfigured) {
    const rows = next.map((c, idx) => ({
      id: c.id,
      name: c.name,
      category: c.category,
      year: c.year,
      logo_url: c.logoUrl || '',
      videos: c.videos ?? null,
      note: c.note || '',
      sample: Boolean(c.sample),
      published: true,
      sort_order: idx,
    }));
    void (async () => {
      try {
        if (rows.length > 0) {
          await supabase.from('clients').upsert(rows, { onConflict: 'id' });
        }
        const { data: existing } = await supabase.from('clients').select('id');
        const keep = new Set(rows.map((r) => r.id));
        const toDelete = (existing || []).map((r: any) => r.id).filter((id: string) => !keep.has(id));
        if (toDelete.length > 0) {
          await supabase.from('clients').delete().in('id', toDelete);
        }
      } catch {
        // ignore if table not initialized yet
      }
    })();
  }
}

export function subscribeDirectoryClients(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const onCustom = () => cb();
  const onStorage = (e: StorageEvent) => {
    if (e.key === LS_KEY) cb();
  };
  window.addEventListener(EVENT_NAME, onCustom);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENT_NAME, onCustom);
    window.removeEventListener('storage', onStorage);
  };
}
