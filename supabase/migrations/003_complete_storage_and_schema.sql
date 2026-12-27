-- Incremental migration 003: Supabase direct video storage columns, extended site_settings, clients table

alter table public.videos
  add column if not exists local_url text default '',
  add column if not exists storage_path text default '',
  add column if not exists external_url text default '';

alter table public.testimonials
  add column if not exists rating numeric not null default 5;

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

insert into public.admins (email, role, invited_by)
values ('professionaleditor152@gmail.com', 'owner', 'setup')
on conflict (email) do nothing;
