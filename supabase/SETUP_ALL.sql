-- Complete Supabase Setup Script (Idempotent — safe to run in Supabase SQL Editor)
-- Project: Naveen Elite Media / EDITNSPOT Portfolio + Testimonial Hall + Full CMS
-- Sets up Postgres tables, RLS policies, Storage buckets (images, thumbnails, videos), and seed data.

create extension if not exists pgcrypto;

-- 1. Core Testimonials Table
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_role text,
  brand text,
  quote text,
  video_type text check (video_type in ('upload', 'youtube', 'vimeo', 'url')),
  video_url text default '',
  thumbnail_url text not null default '',
  year int,
  rating numeric not null default 5,
  featured boolean not null default false,
  player_config jsonb not null default '{}'::jsonb,
  sort_order int default 0,
  published boolean default true,
  created_at timestamptz default now()
);

-- 2. Admins Table & RLS Helper
create table if not exists public.admins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique,
  email text unique not null,
  role text not null default 'editor' check (role in ('owner', 'editor')),
  invited_by text,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select
    auth.role() = 'authenticated'
    and exists (
      select 1
      from public.admins a
      where a.user_id = auth.uid()
         or lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    );
$$;

drop policy if exists "Admins can read admins" on public.admins;
create policy "Admins can read admins"
  on public.admins for select to authenticated
  using (public.is_admin());

drop policy if exists "Admins can manage admins" on public.admins;
create policy "Admins can manage admins"
  on public.admins for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 3. Videos Table (Supabase Storage + Optional Wistia)
create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  wistia_hashed_id text unique,
  title text not null,
  description text default '',
  duration numeric default 0,
  thumbnail_url text default '',
  custom_thumbnail_url text default '',
  local_url text default '',
  storage_path text default '',
  external_url text default '',
  status text not null default 'ready' check (status in ('queued', 'processing', 'ready', 'failed')),
  project_id text default '',
  project_name text default '',
  tags text[] not null default '{}',
  player_config jsonb not null default '{}'::jsonb,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.videos
  add column if not exists local_url text default '',
  add column if not exists storage_path text default '',
  add column if not exists external_url text default '';

create index if not exists videos_status_created_idx on public.videos (status, created_at desc);
alter table public.videos enable row level security;

drop policy if exists "Public can read published videos" on public.videos;
create policy "Public can read published videos"
  on public.videos for select to anon, authenticated
  using (published = true or public.is_admin());

drop policy if exists "Admins manage videos" on public.videos;
create policy "Admins manage videos"
  on public.videos for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 4. Image Assets Library (Supabase Storage WebP)
create table if not exists public.image_assets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  url text not null,
  storage_path text not null default '',
  width int default 0,
  height int default 0,
  size_bytes int default 0,
  tags text[] not null default '{}',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.image_assets enable row level security;

drop policy if exists "Public can read published images" on public.image_assets;
create policy "Public can read published images"
  on public.image_assets for select to anon, authenticated
  using (published = true or public.is_admin());

drop policy if exists "Admins manage image assets" on public.image_assets;
create policy "Admins manage image assets"
  on public.image_assets for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 5. Link Testimonials -> Videos cleanly
alter table public.testimonials
  add column if not exists video_id uuid references public.videos(id) on delete set null,
  add column if not exists player_config jsonb not null default '{}'::jsonb,
  add column if not exists featured boolean not null default false,
  add column if not exists rating numeric not null default 5;

alter table public.testimonials
  alter column video_type drop not null,
  alter column video_url drop not null;

create index if not exists testimonials_published_sort_idx
  on public.testimonials (published, sort_order asc, created_at desc);

alter table public.testimonials enable row level security;

drop policy if exists "Public can read published testimonials" on public.testimonials;
create policy "Public can read published testimonials"
  on public.testimonials for select to anon, authenticated
  using (published = true or public.is_admin());

drop policy if exists "Admins manage testimonials" on public.testimonials;
create policy "Admins manage testimonials"
  on public.testimonials for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 6. Site Settings
create table if not exists public.site_settings (
  id text primary key default 'main',
  site_name text not null default 'EDITNSPOT',
  tagline text not null default 'Promotional Video Editing Studio',
  logo_url text default '/naveen-portrait.jpg',
  favicon_url text default '',
  hero_eyebrow text not null default 'EDITNSPOT · BY NAVEEN',
  hero_title_html text not null default 'We edit. We build. <br/><em>We write.</em>',
  hero_sub text not null default 'Hi, I''m Naveen, the creator behind EDITNSPOT. I help brands grow with scroll-stopping video editing, high-converting websites and content that sells.',
  hero_btn1 text not null default 'View My Work',
  hero_btn2 text not null default 'Client Stories',
  hero_video_id uuid references public.videos(id) on delete set null,
  showreel_eyebrow text default 'Showreel',
  showreel_title text default 'Showreel Highlights',
  showreel_sub text default '',
  portfolio_eyebrow text default 'Work Pedia',
  portfolio_title text default 'Naveen''s Work Pedia',
  clients_sub text default '',
  cta_eyebrow text default 'Let''s Work Together',
  cta_title text default 'Ready to grow your brand?',
  cta_sub text default '',
  canva_url text default '',
  phone text not null default '+919363931694',
  whatsapp text not null default '919363931694',
  whatsapp_text text not null default 'Hi Naveen, I saw your portfolio and want a quote.',
  email text not null default 'professionaleditor152@gmail.com',
  footer_text text not null default '© 2026 EDITNSPOT · Naveen Elite Media.',
  seo_title text not null default 'EDITNSPOT',
  seo_description text not null default 'Promotional reels, brand videos, hospital & clinic commercials, and cinematic edits.',
  seo_image text default '',
  show_sections jsonb not null default '{"hero":true,"stats":true,"works":true,"skills":true,"testimonials":true,"packages":false,"cta":true}'::jsonb,
  global_player_config jsonb not null default '{"playerColor":"#E8C547","autoplay":false,"muted":true,"loop":false,"controlsVisible":true,"bigPlayButton":true,"playbar":true,"volumeControl":true,"fullscreenControl":true,"playbackRateControl":true,"captionsDefault":false,"endBehavior":"stop","aspectRatio":"16:9","borderRadius":16,"borderWidth":1,"borderColor":"rgba(232, 197, 71, 0.28)"}'::jsonb,
  theme jsonb not null default '{"bg":"#0A0A0A","surface":"#141318","accent":"#E8C547","ink":"#F4F2EE","radius":16,"displayFont":"Oswald","bodyFont":"DM Sans","monoFont":"DM Mono","animationsEnabled":true}'::jsonb,
  published boolean not null default true,
  sort_order int not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.site_settings
  add column if not exists showreel_eyebrow text default 'Showreel',
  add column if not exists showreel_title text default 'Showreel Highlights',
  add column if not exists showreel_sub text default '',
  add column if not exists portfolio_eyebrow text default 'Work Pedia',
  add column if not exists portfolio_title text default 'Naveen''s Work Pedia',
  add column if not exists clients_sub text default '',
  add column if not exists cta_eyebrow text default 'Let''s Work Together',
  add column if not exists cta_title text default 'Ready to grow your brand?',
  add column if not exists cta_sub text default '',
  add column if not exists canva_url text default '';

alter table public.site_settings enable row level security;

drop policy if exists "Public can read published site_settings" on public.site_settings;
create policy "Public can read published site_settings"
  on public.site_settings for select to anon, authenticated
  using (published = true or public.is_admin());

drop policy if exists "Admins manage site_settings" on public.site_settings;
create policy "Admins manage site_settings"
  on public.site_settings for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 7. Skills & Categories
create table if not exists public.skill_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.skill_categories enable row level security;
drop policy if exists "Public read active skill_categories" on public.skill_categories;
create policy "Public read active skill_categories"
  on public.skill_categories for select to anon, authenticated
  using (active = true or public.is_admin());
drop policy if exists "Admins manage skill_categories" on public.skill_categories;
create policy "Admins manage skill_categories"
  on public.skill_categories for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.skill_categories(id) on delete set null,
  name text not null,
  level text default 'Expert',
  description text default '',
  icon text default '🎬',
  video_id uuid references public.videos(id) on delete set null,
  tags text[] not null default '{}',
  featured boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.skills enable row level security;
drop policy if exists "Public read published skills" on public.skills;
create policy "Public read published skills"
  on public.skills for select to anon, authenticated
  using (published = true or public.is_admin());
drop policy if exists "Admins manage skills" on public.skills;
create policy "Admins manage skills"
  on public.skills for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- 8. Works & Categories
create table if not exists public.work_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  vertical boolean not null default true,
  featured boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.work_categories enable row level security;
drop policy if exists "Public read published work_categories" on public.work_categories;
create policy "Public read published work_categories"
  on public.work_categories for select to anon, authenticated
  using (published = true or public.is_admin());
drop policy if exists "Admins manage work_categories" on public.work_categories;
create policy "Admins manage work_categories"
  on public.work_categories for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create table if not exists public.works (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.work_categories(id) on delete set null,
  title text not null,
  client_name text default '',
  description text default '',
  video_id uuid references public.videos(id) on delete set null,
  custom_thumbnail_url text default '',
  vertical boolean not null default true,
  aspect_ratio text not null default '9:16',
  player_config jsonb not null default '{}'::jsonb,
  featured boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.works enable row level security;
drop policy if exists "Public read published works" on public.works;
create policy "Public read published works"
  on public.works for select to anon, authenticated
  using (published = true or public.is_admin());
drop policy if exists "Admins manage works" on public.works;
create policy "Admins manage works"
  on public.works for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- 9. Clients Directory
create table if not exists public.clients (
  id text primary key,
  name text not null,
  category text not null check (category in ('medical', 'creators', 'events', 'promotions', 'agencies')),
  year int not null default 2025,
  logo_url text default '',
  videos int,
  note text default '',
  sample boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.clients enable row level security;
drop policy if exists "Public read published clients" on public.clients;
create policy "Public read published clients"
  on public.clients for select to anon, authenticated
  using (published = true or public.is_admin());
drop policy if exists "Admins manage clients" on public.clients;
create policy "Admins manage clients"
  on public.clients for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- 10. Packages, About Blocks, Stats, Social Links
create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price_label text not null,
  billing_note text default '',
  description text default '',
  features jsonb not null default '[]'::jsonb,
  video_id uuid references public.videos(id) on delete set null,
  cta_label text not null default 'Book This Package',
  featured boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.packages enable row level security;
drop policy if exists "Public read published packages" on public.packages;
create policy "Public read published packages"
  on public.packages for select to anon, authenticated
  using (published = true or public.is_admin());
drop policy if exists "Admins manage packages" on public.packages;
create policy "Admins manage packages"
  on public.packages for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create table if not exists public.about_blocks (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'experience' check (kind in ('experience', 'bio', 'highlight')),
  role text not null,
  company text default '',
  dates text default '',
  summary text default '',
  bullets jsonb not null default '[]'::jsonb,
  tools text[] not null default '{}',
  image_url text default '',
  video_id uuid references public.videos(id) on delete set null,
  published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.about_blocks enable row level security;
drop policy if exists "Public read published about_blocks" on public.about_blocks;
create policy "Public read published about_blocks"
  on public.about_blocks for select to anon, authenticated
  using (published = true or public.is_admin());
drop policy if exists "Admins manage about_blocks" on public.about_blocks;
create policy "Admins manage about_blocks"
  on public.about_blocks for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create table if not exists public.stats (
  id uuid primary key default gen_random_uuid(),
  value numeric not null default 0,
  suffix text default '+',
  label text not null,
  published boolean not null default true,
  sort_order int not null default 0
);

alter table public.stats enable row level security;
drop policy if exists "Public read published stats" on public.stats;
create policy "Public read published stats"
  on public.stats for select to anon, authenticated
  using (published = true or public.is_admin());
drop policy if exists "Admins manage stats" on public.stats;
create policy "Admins manage stats"
  on public.stats for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  label text not null,
  url text not null,
  icon_type text not null default 'link',
  published boolean not null default true,
  sort_order int not null default 0
);

alter table public.social_links enable row level security;
drop policy if exists "Public read published social_links" on public.social_links;
create policy "Public read published social_links"
  on public.social_links for select to anon, authenticated
  using (published = true or public.is_admin());
drop policy if exists "Admins manage social_links" on public.social_links;
create policy "Admins manage social_links"
  on public.social_links for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- 11. Pages & Page Builder Sections
create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  seo_title text default '',
  seo_description text default '',
  published boolean not null default true,
  sort_order int not null default 0
);

alter table public.pages enable row level security;
drop policy if exists "Public read published pages" on public.pages;
create policy "Public read published pages"
  on public.pages for select to anon, authenticated
  using (published = true or public.is_admin());
drop policy if exists "Admins manage pages" on public.pages;
create policy "Admins manage pages"
  on public.pages for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create table if not exists public.sections (
  id uuid primary key default gen_random_uuid(),
  page_id uuid not null references public.pages(id) on delete cascade,
  type text not null check (type in (
    'hero', 'stats', 'skills_grid', 'works_grid', 'video_strip',
    'testimonials_hall', 'packages', 'faq', 'cta', 'rich_text'
  )),
  eyebrow text default '',
  title text default '',
  subtitle text default '',
  content jsonb not null default '{}'::jsonb,
  image_url text default '',
  video_id uuid references public.videos(id) on delete set null,
  visible boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

alter table public.sections enable row level security;
drop policy if exists "Public read visible sections" on public.sections;
create policy "Public read visible sections"
  on public.sections for select to anon, authenticated
  using (visible = true or public.is_admin());
drop policy if exists "Admins manage sections" on public.sections;
create policy "Admins manage sections"
  on public.sections for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- 12. Messages & Audit Logs
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text default '',
  subject text default '',
  body text not null,
  read boolean not null default false,
  source text default 'contact_form',
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;
drop policy if exists "Anyone can submit contact message" on public.messages;
create policy "Anyone can submit contact message"
  on public.messages for insert to anon, authenticated
  with check (char_length(trim(name)) > 0 and char_length(trim(email)) > 0 and char_length(trim(body)) > 0);
drop policy if exists "Admins manage messages" on public.messages;
create policy "Admins manage messages"
  on public.messages for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_email text not null default 'system',
  action text not null,
  entity_type text not null,
  entity_id text default '',
  summary text not null,
  diff jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.audit_logs enable row level security;
drop policy if exists "Admins read write audit_logs" on public.audit_logs;
create policy "Admins read write audit_logs"
  on public.audit_logs for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- 13. Supabase Storage Buckets (images, thumbnails, videos)
insert into storage.buckets (id, name, public)
values ('images', 'images', true)
on conflict (id) do update set public = true;

insert into storage.buckets (id, name, public)
values ('thumbnails', 'thumbnails', true)
on conflict (id) do update set public = true;

insert into storage.buckets (id, name, public)
values ('videos', 'videos', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read all media buckets" on storage.objects;
create policy "Public read all media buckets"
  on storage.objects for select to anon, authenticated
  using (bucket_id in ('images', 'thumbnails', 'videos'));

drop policy if exists "Admins manage all media buckets" on storage.objects;
create policy "Admins manage all media buckets"
  on storage.objects for all to authenticated
  using (bucket_id in ('images', 'thumbnails', 'videos') and public.is_admin())
  with check (bucket_id in ('images', 'thumbnails', 'videos') and public.is_admin());

-- 14. Seed Owner Admin, Default Site Settings & Pages
insert into public.admins (email, role, invited_by)
values ('professionaleditor152@gmail.com', 'owner', 'setup')
on conflict (email) do nothing;

insert into public.site_settings (id) values ('main') on conflict (id) do nothing;

insert into public.pages (slug, title, seo_title, published, sort_order) values
  ('home', 'Home', 'EDITNSPOT — Video Editing Portfolio', true, 0),
  ('portfolio', 'Portfolio', 'Portfolio — EDITNSPOT', true, 1),
  ('testimonials', 'Testimonials', 'Client Testimonials — EDITNSPOT', true, 2),
  ('services', 'Services & Skills', 'Services & Skills — EDITNSPOT', true, 3),
  ('contact', 'Contact', 'Contact — EDITNSPOT', true, 4)
on conflict (slug) do nothing;
