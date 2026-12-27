---
name: editnspot-seo
description: Authoritative On-Page, Technical, Local, Off-Page, Content, Schema.org, and Google Search Essentials rules for the EDITNSPOT website. Read before editing routes, metadata, service pages, blog posts, admin SEO tools, or structured data.
---

# EDITNSPOT SEO Playbook & Guardrails

## 1. Search Essentials & Technical SEO
- **Initial HTML Required**: Every public route (`/`, `/services/`, `/services/*`, `/portfolio/`, `/about/`, `/contact/`, `/blog/`, `/blog/*`, `/privacy-policy/`, `/terms/`) must ship visible text, H1, `<title>`, meta description, self-referencing `<link rel="canonical">`, Open Graph, Twitter cards, and JSON-LD directly in the served static/prerendered HTML file—not only via client-side `useEffect`.
- **Index Control**:
  - Central `SITE_URL` constant/env sets canonicals and `sitemap.xml` host.
  - Only the live production host allows `index, follow`. Preview builds, staging deployments, and `/admin` routes must output `<meta name="robots" content="noindex, nofollow">`.
- **Status Codes & Redirects**:
  - Never mask missing routes with a 200 soft-404. Return a real 404 page/status on nonexistent URLs.
  - Configure permanent `301` redirects in deployment config (`vercel.json`) for every legacy route moved into `/services/...` or updated slugs.
- **URL Hygiene**: Lowercase, hyphenated, consistent canonical URL structure reflected identically in `<link rel="canonical">`, `sitemap.xml`, internal `<Link>` elements, and JSON-LD `@id` / `url`.
- **Performance & Media**:
  - Targets: LCP < 2.5s, INP < 200ms, CLS < 0.1.
  - Serve WebP/AVIF images with explicit `width` and `height` attributes and accurate descriptive `alt` text.
  - Lazy-load Wistia video players and below-the-fold images. Respect `prefers-reduced-motion`.

## 2. Keyword Mapping & Cannibalization Prevention
- **One Cluster = One Page**: Each URL owns one primary search intent from `seo/keywords.csv`. Never split identical intent across multiple pages.
- **No Unverified Volume Claims**: Seed keywords require Naveen's verification in Google Keyword Planner and Google Trends plus top-10 SERP inspection before locking final targets.
- **Rollout Waves**:
  - *Wave 1 (Months 0–3)*: Long-tail, niche (clinics, doctors, small business), and Tamil Nadu queries.
  - *Wave 2 (Months 3–6)*: India and Singapore two-word and long-tail queries.
  - *Wave 3 (Month 6+)*: Broader global terms only where Google Search Console confirms impressions/traction.
  - *Head terms*: One-word terms (`video`, `SEO`, `website`) are never standalone targets for a new domain; weave them naturally inside prose.

## 3. Service Page Blueprint
Each page under `/services/<slug>/` must include:
1. Clear H1 containing the primary keyword naturally.
2. Target audience, specific business problem solved, concrete deliverables, transparent workflow/process, realistic timeline, and starting price (only confirmed pricing, otherwise `[Confirm Pricing]`).
3. Real project samples/case studies (Wistia-hosted demos) with verified permission.
4. 5–8 honest, helpful Q&As written for human buyers.
5. One clear WhatsApp CTA pre-filled with the exact service name (number confirmed by Naveen before launch).
6. Internal links to **two related services**, `/portfolio/`, and `/contact/`.

## 4. Trust & Compliance Rules
- Show Naveen's real workflow, software stack, and verified contact channels.
- **Zero fabrication**: Never invent star ratings, review counts, client rosters, view counts, awards, or physical street addresses. Missing info stays marked as a placeholder until Naveen supplies/approves it.
- **Google Business Profile (GBP) Compliance**:
  - Online-only brands do **not** qualify for a Google Business Profile. List a GBP for EDITNSPOT (or emit `LocalBusiness` schema) *only* if EDITNSPOT makes qualifying in-person customer contact under official GBP guidelines and displays accurate, matching NAP details visibly on the page.
  - When building/setting up GBP for clients, the **client** owns the primary account and completes verification directly.

## 5. Structured Data (JSON-LD)
- Valid Schema.org types matching visible page content: `Organization`, `Person` (Naveen), `WebSite`, `Service`, `BreadcrumbList`, `VideoObject` (Wistia videos), `BlogPosting`.
- Use `LocalBusiness` strictly with accurate, visible, verified business contact details.
- Note on `FAQPage`: Google limits `FAQPage` rich results primarily to authoritative government/health sites; include clean visible HTML `<details>` FAQs for users, and only emit schema that strictly reflects visible text without promising rich snippets.
- Validate rendered HTML with Google Rich Results Test and Schema Markup Validator.

## 6. Content, Blog & AI Search Hygiene
- Maintain an editorial plan of 12 customer-question blog articles, each linking contextually to **one** core service page.
- First required post: `/blog/freelance-video-editor-india/` linked from `/blog/` and `/services/video-editing/`, preserving exact approved copy without exaggerated claims (`No. 1`, unverified ratings, or success-rate boasts) and without cloning into city doorway pages.
- No "AI SEO" gimmicks—clear, structured, answer-first prose, clean headings, semantic HTML, and descriptive media serve both Google Search and AI search systems.

## 7. Admin CMS SEO Guardrails
- Allow editing page copy, SEO `<title>`, meta description, services, portfolio videos, testimonials, and blog posts with changes reflected in served HTML upon build/deploy.
- Surface automatic warnings inside `/admin` for missing or duplicate SEO titles/descriptions, missing `alt` text, and title length (>60 chars) or description length (>155–160 chars).

## 8. Analytics & Post-Launch Cadence
- Track privacy-friendly page views plus custom conversion events: WhatsApp clicks (tagged by service) and contact form leads.
- After launch on verified live domain: verify Google Search Console + Bing Webmaster Tools and submit `sitemap.xml`.
- Review weekly (indexing coverage & leads) and monthly (positions 8–20 query opportunities, low-CTR titles, 1–2 useful articles, fresh samples). Never promise #1 rankings.
