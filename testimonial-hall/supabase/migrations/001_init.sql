-- Testimonial Hall schema, RLS policies, storage buckets, and seed data

create extension if not exists pgcrypto;

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  client_role text,
  brand text,
  quote text,
  video_type text not null check (video_type in ('upload', 'youtube', 'vimeo', 'url')),
  video_url text not null,
  thumbnail_url text not null,
  year int,
  sort_order int default 0,
  published boolean default true,
  created_at timestamptz default now()
);

create index if not exists testimonials_published_sort_idx
  on public.testimonials (published, sort_order asc, created_at desc);

alter table public.testimonials enable row level security;

drop policy if exists "Public can read published testimonials" on public.testimonials;
create policy "Public can read published testimonials"
  on public.testimonials
  for select
  to anon, authenticated
  using (published = true or auth.role() = 'authenticated');

drop policy if exists "Authenticated admin can insert testimonials" on public.testimonials;
create policy "Authenticated admin can insert testimonials"
  on public.testimonials
  for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated admin can update testimonials" on public.testimonials;
create policy "Authenticated admin can update testimonials"
  on public.testimonials
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin can delete testimonials" on public.testimonials;
create policy "Authenticated admin can delete testimonials"
  on public.testimonials
  for delete
  to authenticated
  using (true);

-- Storage buckets
insert into storage.buckets (id, name, public)
values ('thumbnails', 'thumbnails', true)
on conflict (id) do update set public = true;

insert into storage.buckets (id, name, public)
values ('videos', 'videos', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read thumbnails and videos" on storage.objects;
create policy "Public read thumbnails and videos"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id in ('thumbnails', 'videos'));

drop policy if exists "Authenticated upload thumbnails and videos" on storage.objects;
create policy "Authenticated upload thumbnails and videos"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id in ('thumbnails', 'videos'));

drop policy if exists "Authenticated update thumbnails and videos" on storage.objects;
create policy "Authenticated update thumbnails and videos"
  on storage.objects
  for update
  to authenticated
  using (bucket_id in ('thumbnails', 'videos'))
  with check (bucket_id in ('thumbnails', 'videos'));

drop policy if exists "Authenticated delete thumbnails and videos" on storage.objects;
create policy "Authenticated delete thumbnails and videos"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id in ('thumbnails', 'videos'));

-- 5 sample seed rows
insert into public.testimonials (
  client_name, client_role, brand, quote, video_type, video_url, thumbnail_url, year, sort_order, published
)
select * from (
  values
    (
      'Super Traffic',
      'Agency Partner',
      'Super Traffic',
      'Naveen enoda videos-ai pudhusa oru level ku kondu poittaaru. Editing quality super, viewers response romba nalla iruku!',
      'youtube',
      'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      'https://i.ytimg.com/vi/aqz-KE-bpKQ/hqdefault.jpg',
      2025,
      0,
      true
    ),
    (
      'Dr. Sabari',
      'Gynaecologist',
      'Signature Clinic',
      'Every patient-education reel hits the exact tone we wanted—clear, warm, and crisp pacing in the first three seconds.',
      'youtube',
      'https://www.youtube.com/watch?v=YE7VzlLtp-4',
      'https://i.ytimg.com/vi/YE7VzlLtp-4/hqdefault.jpg',
      2025,
      1,
      true
    ),
    (
      'Surya Hospital',
      'Medical Marketing',
      'Surya & Pluro Hospitals',
      'Delivering 16 reels a month on schedule without dropping colour or sound quality transformed our local reach.',
      'youtube',
      'https://www.youtube.com/watch?v=LXb3EKWsInQ',
      'https://i.ytimg.com/vi/LXb3EKWsInQ/hqdefault.jpg',
      2025,
      2,
      true
    ),
    (
      'Fasa Products',
      'Founder',
      'Fasa Products (Sri Lanka)',
      'Our 10 monthly product reels look sharper and hold attention far better than any agency edit we tried before.',
      'youtube',
      'https://www.youtube.com/watch?v=ScMzIvxBSi4',
      'https://i.ytimg.com/vi/ScMzIvxBSi4/hqdefault.jpg',
      2024,
      3,
      true
    ),
    (
      'Chord Music Academy',
      'Director',
      'Chord Music Academy',
      'The documentary-style 4K edit captured the soul of our recital and drove record inquiries the week it launched.',
      'youtube',
      'https://www.youtube.com/watch?v=tgbNymZ7vqY',
      'https://i.ytimg.com/vi/tgbNymZ7vqY/hqdefault.jpg',
      2024,
      4,
      true
    )
) as seed(client_name, client_role, brand, quote, video_type, video_url, thumbnail_url, year, sort_order, published)
where not exists (select 1 from public.testimonials limit 1);
