# Naveen Elite Media — Full CMS Setup (Supabase + Wistia)

## 1. Environment Variables (Frontend — Zero Secrets!)
Copy `.env.example` to `.env.local` in both root and `testimonial-hall/`:
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```
Never place `WISTIA_API_TOKEN` or Supabase `service_role` keys inside frontend files or `.env`.

## 2. Database Migrations & Storage
Run SQL migrations in order via Supabase Dashboard SQL Editor or CLI:
1. `testimonial-hall/supabase/migrations/001_init.sql`
2. `supabase/migrations/002_full_cms.sql`

Then insert your admin email into `public.admins`:
```sql
insert into public.admins (email, role)
values ('your-admin@example.com', 'owner')
on conflict (email) do nothing;
```

## 3. Deploy Wistia Edge Functions & Set Token Secret
All Wistia API calls run strictly inside Supabase Edge Functions:
```bash
supabase secrets set WISTIA_API_TOKEN=YOUR_WISTIA_API_TOKEN
supabase functions deploy wistia-projects
supabase functions deploy wistia-upload
supabase functions deploy wistia-list-media
supabase functions deploy wistia-media-update
supabase functions deploy wistia-sync
```

## 4. Rotating the Wistia Token
To rotate the token with zero frontend changes:
```bash
supabase secrets set WISTIA_API_TOKEN=NEW_WISTIA_API_TOKEN
```
Verify from **Admin CMS (`/admin`) -> Settings -> Integrations -> Run Health Check**.

## 5. Build & Run Locally
```bash
# Terminal 1: Main Portfolio + /admin (http://localhost:5173)
npm install
npm run dev

# Terminal 2: Testimonial Hall + /admin + Embed Builder (http://localhost:5175)
cd testimonial-hall
npm install
npm run build:all
npm run dev
```
