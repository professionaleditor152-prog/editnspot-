export type VideoStatus = 'queued' | 'processing' | 'ready' | 'failed';
export type AspectRatio = '16:9' | '9:16' | '1:1' | '3:4';
export type EndBehavior = 'stop' | 'loop' | 'thumbnail';

export interface PlayerConfig {
  playerColor: string;
  autoplay: boolean;
  muted: boolean;
  loop: boolean;
  controlsVisible: boolean;
  bigPlayButton: boolean;
  playbar: boolean;
  volumeControl: boolean;
  fullscreenControl: boolean;
  playbackRateControl: boolean;
  captionsDefault: boolean;
  endBehavior: EndBehavior;
  aspectRatio: AspectRatio;
  borderRadius: number;
  borderWidth: number;
  borderColor: string;
}

export interface WistiaProject {
  id: string;
  name: string;
  media_count: number;
}

export interface VideoRecord {
  id: string;
  wistia_hashed_id: string;
  title: string;
  description: string;
  duration: number;
  thumbnail_url: string;
  custom_thumbnail_url: string;
  status: VideoStatus;
  project_id: string;
  project_name: string;
  tags: string[];
  player_config: Partial<PlayerConfig>;
  published: boolean;
  created_at: string;
  updated_at?: string;
  /** Used in local demo mode or Supabase Storage MP4/WebM/MOV files */
  local_url?: string;
  /** Supabase Storage object path inside the `videos` bucket */
  storage_path?: string;
  /** Legacy fallback URL if an imported row points to YouTube/Vimeo/MP4 */
  external_url?: string;
}

export interface ImageAsset {
  id: string;
  name: string;
  url: string;
  storage_path: string;
  width: number;
  height: number;
  size_bytes: number;
  tags: string[];
  published: boolean;
  created_at: string;
}

export interface ThemeConfig {
  bg: string;
  surface: string;
  accent: string;
  ink: string;
  radius: number;
  displayFont: string;
  bodyFont: string;
  monoFont: string;
  animationsEnabled: boolean;
}

export interface SiteSettings {
  id: string;
  site_name: string;
  tagline: string;
  logo_url: string;
  favicon_url: string;
  hero_eyebrow: string;
  hero_title_html: string;
  hero_sub: string;
  hero_btn1: string;
  hero_btn2: string;
  hero_video_id: string | null;
  showreel_eyebrow: string;
  showreel_title: string;
  showreel_sub: string;
  portfolio_eyebrow: string;
  portfolio_title: string;
  clients_sub: string;
  cta_eyebrow: string;
  cta_title: string;
  cta_sub: string;
  phone: string;
  whatsapp: string;
  whatsapp_text: string;
  email: string;
  footer_text: string;
  seo_title: string;
  seo_description: string;
  seo_image: string;
  canva_url: string;
  show_sections: Record<string, boolean>;
  global_player_config: PlayerConfig;
  theme: ThemeConfig;
  published: boolean;
}

export interface SkillCategory {
  id: string;
  name: string;
  slug: string;
  active: boolean;
  sort_order: number;
}

export interface SkillItem {
  id: string;
  category_id: string | null;
  name: string;
  level: string;
  description: string;
  icon: string;
  video_id: string | null;
  tags: string[];
  featured: boolean;
  published: boolean;
  sort_order: number;
}

export interface WorkCategory {
  id: string;
  name: string;
  slug: string;
  vertical: boolean;
  featured: boolean;
  published: boolean;
  sort_order: number;
}

export interface WorkItem {
  id: string;
  category_id: string | null;
  title: string;
  client_name: string;
  description: string;
  video_id: string | null;
  custom_thumbnail_url: string;
  vertical: boolean;
  aspect_ratio: AspectRatio;
  player_config: Partial<PlayerConfig>;
  featured: boolean;
  published: boolean;
  sort_order: number;
}

export interface PackageItem {
  id: string;
  name: string;
  price_label: string;
  billing_note: string;
  description: string;
  features: string[];
  video_id: string | null;
  cta_label: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
}

export interface CmsTestimonial {
  id: string;
  client_name: string;
  client_role: string | null;
  brand: string | null;
  quote: string | null;
  video_id: string | null;
  video_type: 'upload' | 'youtube' | 'vimeo' | 'url' | null;
  video_url: string;
  thumbnail_url: string;
  year: number | null;
  rating: number;
  featured: boolean;
  published: boolean;
  sort_order: number;
  player_config: Partial<PlayerConfig>;
  created_at: string;
}

export interface AboutBlock {
  id: string;
  kind: 'experience' | 'bio' | 'highlight';
  role: string;
  company: string;
  dates: string;
  summary: string;
  bullets: string[];
  tools: string[];
  image_url: string;
  video_id: string | null;
  published: boolean;
  sort_order: number;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  icon_url?: string;
  published: boolean;
  sort_order: number;
}

export interface SocialLink {
  id: string;
  platform: string;
  label: string;
  url: string;
  icon_type: string;
  published: boolean;
  sort_order: number;
}

export type SectionType =
  | 'hero'
  | 'stats'
  | 'skills_grid'
  | 'works_grid'
  | 'video_strip'
  | 'testimonials_hall'
  | 'packages'
  | 'faq'
  | 'cta'
  | 'rich_text';

export interface CmsPage {
  id: string;
  slug: string;
  title: string;
  seo_title: string;
  seo_description: string;
  published: boolean;
  sort_order: number;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface CmsSection {
  id: string;
  page_id: string;
  type: SectionType;
  eyebrow: string;
  title: string;
  subtitle: string;
  content: {
    richHtml?: string;
    faqs?: FaqEntry[];
    ctaText?: string;
    ctaHref?: string;
    videoIds?: string[];
  };
  image_url: string;
  video_id: string | null;
  visible: boolean;
  sort_order: number;
}

export interface MessageItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  body: string;
  read: boolean;
  source: string;
  created_at: string;
}

export interface AdminUser {
  id: string;
  user_id?: string | null;
  email: string;
  role: 'owner' | 'editor';
  invited_by?: string;
  created_at: string;
}

export interface AuditLogEntry {
  id: string;
  actor_email: string;
  action: string;
  entity_type: string;
  entity_id: string;
  summary: string;
  diff?: Record<string, unknown>;
  created_at: string;
}

export interface VideoReference {
  type: string;
  id: string;
  label: string;
}

export interface CmsSnapshot {
  version: number;
  videos: VideoRecord[];
  projects: WistiaProject[];
  image_assets: ImageAsset[];
  site_settings: SiteSettings;
  skill_categories: SkillCategory[];
  skills: SkillItem[];
  work_categories: WorkCategory[];
  works: WorkItem[];
  packages: PackageItem[];
  testimonials: CmsTestimonial[];
  about_blocks: AboutBlock[];
  stats: StatItem[];
  social_links: SocialLink[];
  pages: CmsPage[];
  sections: CmsSection[];
  messages: MessageItem[];
  admins: AdminUser[];
  audit_logs: AuditLogEntry[];
}
