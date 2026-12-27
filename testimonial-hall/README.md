# Testimonial Hall — Naveen Elite Media

An embeddable 3D curved corridor testimonial gallery (`<ne-testimonials>`), flyer video player, and Supabase admin dashboard for **Naveen Elite Media** (`www.naveenvideoeditor.com`).

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Supabase (optional for local demo — works offline with seed data too)**:
   - Create a Supabase project at https://supabase.com
   - Copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
   - Run `supabase/migrations/001_init.sql` in the Supabase SQL Editor to create the `testimonials` table, RLS policies, public `thumbnails` and `videos` buckets, and 5 starter rows.
   - Create an admin user under **Authentication → Users**.

3. **Run development server**:
   ```bash
   npm run dev
   ```
   - Demo Gallery: `http://localhost:5175/`
   - Admin Panel: `http://localhost:5175/admin`

4. **Build app & embed bundle**:
   ```bash
   npm run build:all
   ```
   - App bundle: `dist/`
   - Embed Web Component bundle: `dist-embed/testimonial-hall.js`

## Embedding on Your Website

```html
<script type="module" src="https://YOUR-HOST/testimonial-hall.js"></script>
<ne-testimonials style="height:100vh"></ne-testimonials>
```

Optional attributes:
- `height="80vh"` (or pixel value)
- `accent="#B8893E"` (gold frame accent colour)
- `autoplay-on-open` (starts videos muted & playing on open)
