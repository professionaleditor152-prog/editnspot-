# EDITNSPOT — Project & Engineering Rules (`AGENTS.md`)

This repository powers **EDITNSPOT** (founded by Naveen, Tamil Nadu, India), serving India first, Singapore next, and global remote clients.

## 1. Non-Negotiable Principles
1. **Follow Google Search Essentials only.** Never use doorway pages, keyword stuffing, fake structured data, cloaking, link schemes, or mass-generated thin city/keyword pages.
2. **Audit before editing.** Always inspect existing routes, components, Supabase tables/policies, and Wistia integrations before modifying code. Never remove working features or existing valid SEO unless approved.
3. **Never invent proof.** Never fabricate reviews, ratings, client counts, video counts, awards, case studies, or office addresses. Leave an explicit placeholder (`[NEEDS CONFIRMATION]`) and publish client names, logos, metrics, WhatsApp numbers, or testimonials only with confirmed written approval.
4. **Never expose secrets.** API keys, service-role keys, and Wistia tokens stay strictly out of frontend code, git commits, and chat messages. Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (public anon key with strict RLS) belong in client `.env`.

## 2. Architecture & URL Rules
- **Tech stack**: React 18 + Vite + React Router (`v7`), Supabase (Postgres + Auth + Storage + Edge Functions), Wistia (video hosting/playback), Vercel deployment.
- **Subfolders, NOT subdomains**: All services and content live under one root domain via clean lowercase hyphenated subfolder URLs (`/services/video-editing/`, `/blog/...`, etc.).
- **One primary keyword cluster per page**: Never create competing pages targeting the same search intent. If Website Development and Website Creation show identical search intent in live SERP checks, merge them cleanly with a `301` redirect.
- **Location discipline**: Add a regional/city page *only* when it carries unique, genuinely helpful local content and proof—never clone the same template across cities.

## 3. Technical SEO & Performance Standards
- **Initial HTML delivery**: Every indexable public URL must emit its full HTML content, heading hierarchy, meta tags, canonical, OG/Twitter tags, and JSON-LD in the initial HTTP response (static prerendering / SSR), never relying solely on post-hydration JavaScript.
- **Single `SITE_URL` config**: Configure the live domain in one central `SITE_URL` environment/config variable. Preview, staging, and `/admin` routes must emit `noindex, nofollow`; allow indexing only on the verified production domain.
- **HTTP & crawl hygiene**: Clean `sitemap.xml`, `robots.txt`, real HTTP `404` for unknown routes, and `301` redirects whenever legacy routes move.
- **Core Web Vitals targets**: Mobile-first design targeting LCP < 2.5s, INP < 200ms, CLS < 0.1. Use sized WebP/AVIF images with descriptive `alt` text, lazy-load below-the-fold media and Wistia players, and honor `prefers-reduced-motion`.
- **Security & accessibility**: HTTPS, keyboard navigation, accessible contrast, `admin` authentication protected with Supabase RLS enforced on all write paths.

## 4. Verification Before Done
Every implementation phase must be verified in a real browser (desktop & mobile) and checked for console errors, horizontal overflow, served initial HTML metadata, structured data validity, internal links, and `robots.txt` / `sitemap.xml` accuracy.
