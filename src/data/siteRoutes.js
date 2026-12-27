import { SITE_URL } from '../config/siteConfig';

export const SITE_ORIGIN = SITE_URL;

export const SERVICE_NAV_ITEMS = [
  {
    path: '/services/video-editing/',
    title: 'Video Editing',
    shortDesc: 'Reels, YouTube edits, clinic promos & commercial finishing',
    badge: 'Video Editing',
  },
  {
    path: '/services/content-writing/',
    title: 'Content Writing',
    shortDesc: 'Website copy, SEO blog writing, reel scripts & brand captions',
    badge: 'Content Writing',
  },
  {
    path: '/services/website-development/',
    title: 'Website Development',
    shortDesc: 'Custom React/Vite websites, booking flows & admin dashboards',
    badge: 'Custom Web Dev',
  },
  {
    path: '/services/website-creation/',
    title: 'Website Creation',
    shortDesc: 'Affordable fast-launch websites for small businesses & clinics',
    badge: 'Starter Websites',
  },
  {
    path: '/services/social-media-marketing/',
    title: 'Social Media Marketing',
    shortDesc: 'Reel strategy, ad creatives, content calendars & brand growth funnels',
    badge: 'Social Growth',
  },
  {
    path: '/services/google-business-profile/',
    title: 'Google Business Profile',
    shortDesc: 'Compliant Google Maps setup, categories & owner-first verification',
    badge: 'GBP Setup',
  },
  {
    path: '/services/seo/',
    title: 'Basic SEO for Business',
    shortDesc: 'On-page structure, local SEO, sitemaps, schema & Search Console',
    badge: 'Basic SEO',
  },
];

export const ROUTE_META = {
  '/': {
    pageSlug: 'home',
    topTitle: 'EDITNSPOT',
    seoTitle: 'EDITNSPOT — Video Editing, Websites, Content Writing & Basic SEO by Naveen',
    seoDescription:
      'EDITNSPOT by Naveen (Tamil Nadu, India) — Video Editing, Content Writing, Website Development, Website Creation, Google Business Profile setup & Basic SEO for India, Singapore and worldwide clients.',
    ogType: 'website',
    breadcrumbs: [{ label: 'Home', path: '/' }],
  },
  '/services': {
    pageSlug: 'services',
    topTitle: 'Services',
    seoTitle: 'Services — Video Editing, Websites, Content Writing, GBP & SEO | EDITNSPOT',
    seoDescription:
      'Explore all six equal creative and digital services from EDITNSPOT: Video Editing, Content Writing, Website Development, Website Creation, Google Business Profile Setup & Basic SEO.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services/' },
    ],
  },
  '/services/video-editing': {
    pageSlug: 'service-video-editing',
    topTitle: 'Video Editing',
    seoTitle: 'Video Editing Services for Small Business, Reels & Clinics | EDITNSPOT',
    seoDescription:
      'Video editing services for small businesses, clinics, doctors, and creators across India, Singapore & worldwide: reels, YouTube edits, promos & bilingual captions.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services/' },
      { label: 'Video Editing', path: '/services/video-editing/' },
    ],
  },
  '/services/content-writing': {
    pageSlug: 'service-content-writing',
    topTitle: 'Content Writing',
    seoTitle: 'Content Writing Services for Small Business, Blogs & Reels | EDITNSPOT',
    seoDescription:
      'Content writing services for small businesses, startups, and clinics: clear website copy, SEO blog posts, video hooks, and social captions tailored for buyers.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services/' },
      { label: 'Content Writing', path: '/services/content-writing/' },
    ],
  },
  '/services/website-development': {
    pageSlug: 'service-website-development',
    topTitle: 'Website Development',
    seoTitle: 'Custom Website Development Services for Small Business | EDITNSPOT',
    seoDescription:
      'Custom responsive website development using React & Vite for small businesses, clinics, and brands needing speed, clean SEO, WhatsApp conversion flows & CMS tools.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services/' },
      { label: 'Website Development', path: '/services/website-development/' },
    ],
  },
  '/services/website-creation': {
    pageSlug: 'service-website-creation',
    topTitle: 'Website Creation',
    seoTitle: 'Affordable Small Business Website Creation Service | EDITNSPOT',
    seoDescription:
      'Low-cost, fast-loading starter and one-page website creation for local businesses, clinics, and creators ready to launch cleanly online.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services/' },
      { label: 'Website Creation', path: '/services/website-creation/' },
    ],
  },
  '/services/social-media-marketing': {
    pageSlug: 'service-social-media-marketing',
    topTitle: 'Social Media Marketing',
    seoTitle: 'Social Media Marketing & Reel Growth Strategy | EDITNSPOT',
    seoDescription:
      'Social media marketing for clinics, creators, and brands across India, Singapore & global remote teams: monthly reel strategy, ad creatives, scripts & WhatsApp lead funnels.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services/' },
      { label: 'Social Media Marketing', path: '/services/social-media-marketing/' },
    ],
  },
  '/services/google-business-profile': {
    pageSlug: 'service-gbp',
    topTitle: 'Google Business Profile',
    seoTitle: 'Google Business Profile Creation & Setup Service | EDITNSPOT',
    seoDescription:
      'Compliant Google Business Profile creation and optimization for qualifying storefronts, clinics, and local businesses — with full owner access retained by you.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services/' },
      { label: 'Google Business Profile', path: '/services/google-business-profile/' },
    ],
  },
  '/services/seo': {
    pageSlug: 'service-seo',
    topTitle: 'Basic SEO for Business',
    seoTitle: 'Basic SEO Services for Small Business & New Websites | EDITNSPOT',
    seoDescription:
      'Google Search Essentials basic SEO for small business websites: clean titles, meta tags, on-page structure, Search Console verification, sitemaps & local SEO.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services/' },
      { label: 'Basic SEO', path: '/services/seo/' },
    ],
  },
  '/photography-videography': {
    pageSlug: 'photography-videography',
    topTitle: 'Photography & Videography',
    seoTitle: 'Photography & Videography — Events, Shoots & Brand Films | EDITNSPOT',
    seoDescription:
      'On-location shoots, restaurant & food visuals, product photography, and event videography connected cleanly with post-production.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services/' },
      { label: 'Photography & Videography', path: '/photography-videography/' },
    ],
  },
  '/portfolio': {
    pageSlug: 'portfolio',
    topTitle: 'Portfolio',
    seoTitle: "Naveen's Work Pedia — Complete Video & Web Portfolio | EDITNSPOT",
    seoDescription:
      'Explore categorized Wistia-hosted video editing samples across Social Media Reels, Events, Cinema Stars, International Clients, Food & Restaurant, Speed Ramps & Promotions.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Portfolio', path: '/portfolio/' },
    ],
  },
  '/about': {
    pageSlug: 'about',
    topTitle: 'About EDITNSPOT',
    seoTitle: 'About Naveen & EDITNSPOT — Experience, Process & Studio Craft',
    seoDescription:
      'Meet Naveen, founder of EDITNSPOT in Tamil Nadu, India — working method, software workflow, and cross-border creative experience for India, Singapore & worldwide clients.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about/' },
    ],
  },
  '/testimonials': {
    pageSlug: 'testimonials',
    topTitle: 'Client Stories',
    seoTitle: 'Client Testimonials & Stories | EDITNSPOT',
    seoDescription:
      'Watch client testimonial stories and real project collaborations delivered by EDITNSPOT.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Testimonials', path: '/testimonials/' },
    ],
  },
  '/clients': {
    pageSlug: 'clients',
    topTitle: 'Clients Worked With',
    seoTitle: 'Clients Directory — Clinics, Creators, Brands & Agencies | EDITNSPOT',
    seoDescription:
      'Browse EDITNSPOT project collaborations across medical clinics, agencies, education, food & hospitality, retail brands, and creators.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about/' },
      { label: 'Clients', path: '/clients/' },
    ],
  },
  '/contact': {
    pageSlug: 'contact',
    topTitle: 'Contact & Enquiry',
    seoTitle: 'Contact EDITNSPOT — Request a Project Quote',
    seoDescription:
      'Reach Naveen at EDITNSPOT via WhatsApp (+91 93639 31694), email (professionaleditor152@gmail.com), or our enquiry form for transparent quotes.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Contact', path: '/contact/' },
    ],
  },
  '/blog': {
    pageSlug: 'blog',
    topTitle: 'Blog & Insights',
    seoTitle: 'Blog & Creative Growth Insights | EDITNSPOT',
    seoDescription:
      'Practical guides from EDITNSPOT on freelance video editing, on-page SEO, technical React speed, Google Business Profile compliance, content writing, and local marketing.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Blog', path: '/blog/' },
    ],
  },
  '/privacy-policy': {
    pageSlug: 'privacy-policy',
    topTitle: 'Privacy Policy',
    seoTitle: 'Privacy Policy | EDITNSPOT',
    seoDescription:
      'Privacy Policy explaining how EDITNSPOT handles enquiry submissions, privacy-friendly analytics, WhatsApp contact handoffs, and client media files.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Privacy Policy', path: '/privacy-policy/' },
    ],
  },
  '/terms': {
    pageSlug: 'terms',
    topTitle: 'Terms of Service',
    seoTitle: 'Terms of Service | EDITNSPOT',
    seoDescription:
      'Project workflow, revision expectations, copyright/media permissions, Google Business Profile ownership, and honest SEO terms at EDITNSPOT.',
    ogType: 'website',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Terms of Service', path: '/terms/' },
    ],
  },
};

export const SERVICE_PAGE_DATA = {
  '/services/video-editing': {
    path: '/services/video-editing/',
    serviceName: 'Video Editing Services',
    eyebrow: 'Video Editing · India, Singapore & Worldwide',
    heroTitle: 'Video Editing Services for',
    heroHighlight: 'Small Businesses & Brands',
    heroSub:
      'Clean 4K reels, clinic educational shorts, YouTube videos, and commercial promos engineered around 3-second visual hooks and bilingual captions.',
    introTitle: 'Retention-first video editing built for real customer action',
    introBody:
      'Good raw footage gets skipped when openings drag or audio sounds uneven. EDITNSPOT structures your clips around crisp opening hooks, clean bilingual Tamil/English typography, dialogue balancing, and natural DaVinci Resolve colour finishing so viewers watch to the end.',
    highlightStat: 'Starting from: [Confirm Starting Price] · Turnaround: [Confirm Delivery Window]',
    categoryIds: ['cat-social-media-reels', 'cat-cinema-stars', 'cat-speed-ramp', 'cat-event-reels', 'cat-promotions'],
    deliverables: [
      {
        title: 'Instagram Reels & YouTube Shorts',
        detail: 'Pattern-interrupt openings, legible safe-zone captions, sound design, and pacing tuned for vertical discovery.',
      },
      {
        title: 'Doctor & Clinic Educational Reels',
        detail: 'Respectful medical explainer cuts with accurate terminology callouts and natural skin-tone grading.',
      },
      {
        title: 'YouTube & Promotional Brand Videos',
        detail: 'Long-form trimming, B-roll rhythm, motion graphics, and platform-sized exports for product launches and offers.',
      },
      {
        title: 'Commercial Finishing & Speed Ramps',
        detail: 'Beat-matched velocity transitions, colour matching across cameras, and clean voice mastering.',
      },
    ],
    workflow: [
      { step: '01', title: 'Footage & Goal Brief', desc: 'Send clips via Google Drive or cloud link with language, reference style, and CTA goal.' },
      { step: '02', title: 'Scope, Price & Date', desc: 'Confirm video count, starting price, included revisions, and delivery schedule before editing starts.' },
      { step: '03', title: 'First Draft Review', desc: 'Watch via Wistia or preview link and mark timestamps for any pacing or text changes.' },
      { step: '04', title: 'Final Multi-Ratio Delivery', desc: 'Receive finished 9:16 or 16:9 exports sized cleanly for social upload and website embedding.' },
    ],
    benefits: [
      'Fully remote cloud workflow serving Tamil Nadu, India, Singapore & global clients',
      'Consistent software workflow across DaVinci Resolve, Premiere Pro, After Effects, CapCut & Photoshop',
      'Honest revision rounds and clear delivery timelines confirmed upfront',
      'Direct coordination if paired with content writing or website embedding',
    ],
    faqs: [
      {
        question: 'Can I record raw clips on my phone?',
        answer: 'Yes. Recording in good light with a steady frame and clear audio is plenty to edit clean reels and promos.',
      },
      {
        question: 'Do you support Tamil and English captions?',
        answer: 'Yes. Tell us your preferred language and caption style when sending your footage.',
      },
      {
        question: 'How long does editing take?',
        answer: 'Delivery time depends on length, style, and batch size; we confirm an exact delivery date before starting.',
      },
      {
        question: 'Who provides licensed background music?',
        answer: 'We agree upfront whether you provide cleared brand audio or use approved royalty-free tracks.',
      },
      {
        question: 'Can good editing guarantee more views or sales?',
        answer: 'No. Editing clarifies your message and keeps viewers watching, while results also depend on your topic, offer, and posting consistency.',
      },
    ],
    relatedLinks: [
      { label: 'Content Writing Services', path: '/services/content-writing/' },
      { label: 'Website Development', path: '/services/website-development/' },
      { label: 'Watch Full Video Portfolio', path: '/portfolio/' },
      { label: 'Contact EDITNSPOT', path: '/contact/' },
    ],
  },
  '/services/content-writing': {
    path: '/services/content-writing/',
    serviceName: 'Content Writing Services',
    eyebrow: 'Content Writing · Web, Blogs & Reel Scripts',
    heroTitle: 'Content Writing Services for',
    heroHighlight: 'Websites, Blogs & Reels',
    heroSub:
      'Clear, buyer-focused copywriting for small businesses, clinics, and startups — website service pages, SEO blog drafts, social captions, and spoken video hooks.',
    introTitle: 'Words that explain what you sell without buzzword fluff',
    introBody:
      'Many small business websites launch with vague placeholder copy that confuses visitors and gives search engines nothing clear to index. EDITNSPOT writes structured service pages, scannable blog articles, and short spoken video scripts aligned with real buyer questions.',
    highlightStat: 'Starting from: [Confirm Starting Price] · Turnaround: [Confirm Delivery Window]',
    categoryIds: ['cat-social-media-reels', 'cat-promotions', 'cat-vlog-shop-promo'],
    deliverables: [
      {
        title: 'Website & Service Page Copy',
        detail: 'Buyer-clear headlines, problem framing, deliverables tables, honest FAQs, and WhatsApp call-to-action flows.',
      },
      {
        title: 'SEO Blog Writing',
        detail: 'Search-intent guides built around real customer questions without keyword stuffing or generic filler.',
      },
      {
        title: 'Short-Form Video & Reel Scripts',
        detail: '0–3 second spoken hooks, concise visual cues, and end-card CTAs tailored for camera-shy founders and doctors.',
      },
      {
        title: 'Social Captions & Brand Profiles',
        detail: 'Readable Instagram/LinkedIn captions and concise About pages that sound genuinely like your brand.',
      },
    ],
    workflow: [
      { step: '01', title: 'Discovery Call / Voice Note', desc: 'Share your service details, customer objections, and target region in plain words.' },
      { step: '02', title: 'Outline & Keyword Fit', desc: 'Map headings cleanly to one clear reader intent and page structure.' },
      { step: '03', title: 'Draft & Client Fact-Check', desc: 'You review every draft—especially technical or medical facts—for accuracy and brand tone.' },
      { step: '04', title: 'Publish-Ready Handoff', desc: 'Delivered with clean H1–H3 structure, title tag suggestions, meta descriptions, and internal links.' },
    ],
    benefits: [
      'Direct synergy with EDITNSPOT video hooks and website layouts',
      'Plain, natural English tailored for Indian, Singaporean, and international readers',
      'Zero fake claims, zero keyword stuffing, human review first',
      'Structured cleanly for both Google Search and AI answer summaries',
    ],
    faqs: [
      {
        question: 'Do you write website copy and blog posts together?',
        answer: 'Yes. We can write your core service pages first and follow up with helpful educational blog guides.',
      },
      {
        question: 'Do doctors or specialists review medical articles?',
        answer: 'Always. We structure your clinical voice notes or notes cleanly, and the doctor approves medical accuracy before publication.',
      },
      {
        question: 'Can you write spoken scripts for Instagram Reels?',
        answer: 'Yes — every reel script includes a clear opening hook, talking bullets, caption text, and call to action.',
      },
      {
        question: 'How is pricing calculated?',
        answer: 'Pricing is quoted per page, per article, or per script batch after reviewing scope and research depth ([Confirm Starting Price]).',
      },
      {
        question: 'Do you use AI tools blindly?',
        answer: 'No. Every page is edited for clarity, real business examples, and honest phrasing without filler.',
      },
    ],
    relatedLinks: [
      { label: 'Basic SEO Services', path: '/services/seo/' },
      { label: 'Video Editing Services', path: '/services/video-editing/' },
      { label: 'Read EDITNSPOT Blog', path: '/blog/' },
      { label: 'Contact EDITNSPOT', path: '/contact/' },
    ],
  },
  '/services/website-development': {
    path: '/services/website-development/',
    serviceName: 'Website Development Services',
    eyebrow: 'Custom Web Engineering · React, Vite & CMS',
    heroTitle: 'Custom Website Development for',
    heroHighlight: 'High-Converting Brands',
    heroSub:
      'Mobile-first React/Vite websites engineered for fast Core Web Vitals, clean technical SEO, lazy-loaded Wistia video showcases, and custom admin workflows.',
    introTitle: 'Engineered performance websites built beyond rigid templates',
    introBody:
      'When growing clinics, studios, and B2B teams outgrow slow page builders, bloated plugins drag mobile speed and break layouts. EDITNSPOT develops clean, modular web architecture with static initial HTML delivery, accessible contrast, and WhatsApp lead routing.',
    highlightStat: 'Starting from: [Confirm Starting Price] · Turnaround: [Confirm Delivery Window]',
    categoryIds: ['cat-promotions', 'cat-vlog-shop-promo', 'cat-foreign-clients'],
    deliverables: [
      {
        title: 'Custom React / Vite Frontends',
        detail: 'Tailored dark/light brand UI, responsive 320px–2560px grids, and accessible keyboard navigation.',
      },
      {
        title: 'Technical SEO & Prerendered HTML',
        detail: 'Initial HTML content delivery, self-referencing canonicals, XML sitemaps, clean redirects & Schema.org markup.',
      },
      {
        title: 'Wistia Video & Portfolio Integration',
        detail: 'Fast WebP thumbnails and lazy-loaded video players that showcase promos without blocking page load.',
      },
      {
        title: 'Supabase Database & Admin CMS Options',
        detail: 'Protected role-based admin dashboards for managing portfolio items, blogs, SEO titles, and enquiries.',
      },
    ],
    workflow: [
      { step: '01', title: 'Architecture & Sitemap', desc: 'Confirm pages, conversion paths, custom functionality, and domain/hosting setup.' },
      { step: '02', title: 'UI Build & Copy Integration', desc: 'Build clean responsive views paired with real content and approved assets.' },
      { step: '03', title: 'SEO, Performance & RLS Security', desc: 'Optimize Core Web Vitals, verify initial HTML tags, and enforce Supabase Row Level Security.' },
      { step: '04', title: 'Cross-Device Launch Check', desc: 'Test links, mobile layout, Lighthouse scores, and Search Console readiness before launch.' },
    ],
    benefits: [
      'Direct designer + developer + video alignment under one workflow',
      'Targets LCP < 2.5s, INP < 200ms, CLS < 0.1 on mobile connections',
      'Clean subfolder URL structure ready to scale with blogs and services',
      'No bloated page-builder lock-in',
    ],
    faqs: [
      {
        question: 'What is the difference between Website Development and Website Creation here?',
        answer: 'Website Development covers custom-coded React sites, tailored interactions, CMS tools, and complex integrations. Website Creation covers streamlined, affordable 1-to-5 page starter sites.',
      },
      {
        question: 'Can you embed my brand reels without slowing the site down?',
        answer: 'Yes. We pair sized WebP thumbnails with lazy-loaded Wistia embeds so videos load only when opened or scrolled near.',
      },
      {
        question: 'Will my website work properly on Google Search?',
        answer: 'Every public page ships semantic headings, clean initial HTML metadata, canonical tags, and valid sitemap links.',
      },
      {
        question: 'Do I own my domain and code?',
        answer: 'Yes — your domain, hosting account, and repository stay under your own verified accounts.',
      },
      {
        question: 'Can you update or manage pages after launch?',
        answer: 'Yes, either via a protected Supabase Admin panel or an agreed post-launch update plan.',
      },
    ],
    relatedLinks: [
      { label: 'Affordable Website Creation', path: '/services/website-creation/' },
      { label: 'Basic SEO Setup', path: '/services/seo/' },
      { label: 'Explore Web & Video Portfolio', path: '/portfolio/' },
      { label: 'Contact EDITNSPOT', path: '/contact/' },
    ],
  },
  '/services/website-creation': {
    path: '/services/website-creation/',
    serviceName: 'Affordable Website Creation',
    eyebrow: 'Starter Business Websites · Fast & Clear Launch',
    heroTitle: 'Affordable Website Creation for',
    heroHighlight: 'Small Businesses & Clinics',
    heroSub:
      'Simple, fast-loading 1-to-5 page websites designed for local shops, doctors, clinics, trainers, and solo founders moving beyond Instagram-only links.',
    introTitle: 'A credible digital home without enterprise agency pricing',
    introBody:
      'If you run a clinic, showroom, tutoring centre, or service business, customers search your name on Google before messaging you. EDITNSPOT creates clean, mobile-friendly starter websites with clear service details, clickable phone/WhatsApp buttons, and foundational SEO basics.',
    highlightStat: 'Starting from: [Confirm Starting Price] · Turnaround: [Confirm Delivery Window]',
    categoryIds: ['cat-vlog-shop-promo', 'cat-promotions', 'cat-food-restaurant'],
    deliverables: [
      {
        title: 'One-Page or 3–5 Page Business Site',
        detail: 'Hero offer, core services, real photos/reels, honest FAQs, and clear contact section tailored to small budgets.',
      },
      {
        title: 'Click-to-WhatsApp & Call Buttons',
        detail: 'Pre-filled WhatsApp enquiry buttons and clear phone links formatted cleanly for mobile visitors.',
      },
      {
        title: 'Mobile-First Responsive Layout',
        detail: 'Readable text (16px body, strong contrast) checked from 320px phones to desktop displays.',
      },
      {
        title: 'Domain, SSL & Starter SEO Setup',
        detail: 'HTTPS setup, clean title/meta description tags, image alt text, and sitemap submission guidance.',
      },
    ],
    workflow: [
      { step: '01', title: 'Business Details Checklist', desc: 'Share your logo, service list, photos, phone/WhatsApp number, and target city.' },
      { step: '02', title: 'Layout & Copy Draft', desc: 'We structure a clear page around what local buyers need to see within 10 seconds.' },
      { step: '03', title: 'Review & Revisions', desc: 'Check live preview link on your phone and confirm exact wording, photos, and pricing.' },
      { step: '04', title: 'Go Live With Full Ownership', desc: 'Launch on your `.com` or `.in` domain with clean HTTPS and Search Console guidance.' },
    ],
    benefits: [
      'Affordable starter scope tailored for Indian and regional small businesses',
      'Clean mobile load speed instead of heavy multi-megabyte templates',
      'Ready to pair directly with your Google Business Profile website link',
      'Easy upgrade path later into custom Website Development or Blog expansion',
    ],
    faqs: [
      {
        question: 'Who is Website Creation best suited for?',
        answer: 'Local clinics, doctors, restaurants, photographers, tuition academies, and service providers wanting a fast, honest website quickly.',
      },
      {
        question: 'Do I already need a .com domain before messaging you?',
        answer: 'No. We help you pick and register a clean domain directly inside your own registrar account when ready.',
      },
      {
        question: 'Can this later expand into a larger custom website?',
        answer: 'Yes. Because we use clean modern web components, you can add dedicated service pages and a blog whenever your business grows.',
      },
      {
        question: 'Are hosting or third-party domain renewals included?',
        answer: 'Domain registrar fees are paid directly by you so you always retain ownership; hosting options (such as Vercel free tier or paid tiers) are clearly explained upfront.',
      },
      {
        question: 'What is the starting cost?',
        answer: 'Send your page count and requirements on WhatsApp for an exact quote ([Confirm Starting Price]).',
      },
    ],
    relatedLinks: [
      { label: 'Custom Website Development', path: '/services/website-development/' },
      { label: 'Google Business Profile Setup', path: '/services/google-business-profile/' },
      { label: 'View Portfolio Work', path: '/portfolio/' },
      { label: 'Contact EDITNSPOT', path: '/contact/' },
    ],
  },
  '/services/social-media-marketing': {
    path: '/services/social-media-marketing/',
    serviceName: 'Social Media Marketing',
    eyebrow: 'Social Media Marketing · Reels, Ads & Growth Systems',
    heroTitle: 'Social Media Marketing for',
    heroHighlight: 'Clinics, Creators & Brands',
    heroSub:
      'Turn attention into direct customer enquiries with strategic short-form reel calendars, hook scripting, Meta ad creatives, and clean WhatsApp conversion paths.',
    introTitle: 'Content + creative production connected around real inbound leads',
    introBody:
      'Posting random videos without a hook strategy or follow-up funnel wastes recording time. EDITNSPOT pairs monthly social content planning, spoken reel scripts, performance ad cuts, and campaign creative systems tailored for local and global brands.',
    highlightStat: 'Starting from: [Confirm Starting Price] · Monthly Calendars & Ad Creatives',
    categoryIds: ['cat-social-media-reels', 'cat-promotions', 'cat-ai-videos', 'cat-vlog-shop-promo'],
    deliverables: [
      {
        title: 'Monthly Reel Strategy & Content Calendar',
        detail: 'Topic pillars, filming checklists, and posting cadence matched to your clinic, shop, or personal brand.',
      },
      {
        title: 'Hook-First Video Editing & Bilingual Captions',
        detail: 'Consistent 9:16 vertical cuts engineered to hold viewer attention through the first 3 seconds.',
      },
      {
        title: 'Performance Ad Creative Variations',
        detail: 'Multiple opening hooks and offer angles formatted cleanly for Instagram & Meta campaign testing.',
      },
      {
        title: 'WhatsApp & Website Funnel Routing',
        detail: 'Clear profile links, call-to-action captions, and landing-page handoffs that turn views into messages.',
      },
    ],
    workflow: [
      { step: '01', title: 'Offer & Audience Audit', desc: 'Review your existing Instagram/YouTube grid, competitors, and ideal customer questions.' },
      { step: '02', title: 'Content Calendar & Scripts', desc: 'Deliver clear topic prompts and spoken hooks so recording takes under 1 hour a week.' },
      { step: '03', title: 'Edit, Grade & Caption Polish', desc: 'Cut, sound-balance, and polish each batch with safe-zone subtitles and cohesive brand style.' },
      { step: '04', title: 'Review & Monthly Iteration', desc: 'Double down on winning hooks, refine CTAs, and support seasonal launches cleanly.' },
    ],
    benefits: [
      'Direct integration between strategy, scriptwriting, and video editing—zero agency handoff lag',
      'Designed specifically for medical clinics, food/retail outlets, educators & scaling founders',
      'Bilingual Tamil & English creative capability plus Singapore & global remote support',
      'Honest reporting focused on real WhatsApp enquiries rather than vanity metrics',
    ],
    faqs: [
      {
        question: 'Do you handle both the content ideas and the video editing?',
        answer: 'Yes. We give you clear shooting prompts and scripts, then edit your raw clips into finished Instagram Reels and Shorts.',
      },
      {
        question: 'Can you help run creatives for local clinics and retail brands?',
        answer: 'Yes — we build compliant awareness reels, promotional offer cuts, and festive ad creatives ready for your ad account.',
      },
      {
        question: 'Do I have to share my Instagram login password?',
        answer: 'Never required. We can deliver finished files and captions via drive/WhatsApp so you publish securely from your own account.',
      },
      {
        question: 'Can social media marketing guarantee a viral hit or fixed follower count?',
        answer: 'No honest marketer can guarantee virality or exact sales numbers. Consistent hook clarity and useful offers build steady momentum over time.',
      },
      {
        question: 'How is monthly pricing structured?',
        answer: 'Pricing depends on monthly reel volume and script/strategy scope ([Confirm Starting Price]). Message on WhatsApp for a tailored monthly plan.',
      },
    ],
    relatedLinks: [
      { label: 'Video Editing Services', path: '/services/video-editing/' },
      { label: 'Content Writing Services', path: '/services/content-writing/' },
      { label: 'View Promotional Reels', path: '/portfolio/' },
      { label: 'Contact EDITNSPOT', path: '/contact/' },
    ],
  },
  '/services/google-business-profile': {
    path: '/services/google-business-profile/',
    serviceName: 'Google Business Profile Setup',
    eyebrow: 'Google Business Profile · Compliant Local Setup',
    heroTitle: 'Google Business Profile Creation &',
    heroHighlight: 'Optimization Service',
    heroSub:
      'Clean, guideline-compliant Google Maps profile setup for clinics, shops, restaurants, and eligible service businesses across India & Singapore — with full ownership kept in your hands.',
    introTitle: 'Accurate Maps visibility without suspension risks or agency lock-in',
    introBody:
      'Many clinics and local businesses lose local calls due to incorrect primary categories, unverified pins, missing service menus, or profiles opened under a third party’s email. EDITNSPOT sets up and optimizes eligible Google Business Profiles cleanly under your own Google account.',
    highlightStat: 'Starting from: [Confirm Starting Price] · Client Retains 100% Ownership',
    categoryIds: ['cat-food-restaurant', 'cat-vlog-shop-promo', 'cat-promotions'],
    deliverables: [
      {
        title: 'Eligibility & Guideline Check First',
        detail: 'Verify storefront signage or Service-Area compliance per Google rules before risking rejection or suspension.',
      },
      {
        title: 'Primary & Secondary Category Tuning',
        detail: 'Match accurate business categories (e.g., clinic specialties, restaurant types, local services) and clean descriptions.',
      },
      {
        title: 'Service List, Hours, Photos & Website Link',
        detail: 'Upload clear storefront/interior photos, business hours, and UTM-tagged links back to your website.',
      },
      {
        title: 'Owner-First Verification & Review Playbook',
        detail: 'The client completes Google verification directly on their account and gets an ethical guide to request honest customer reviews.',
      },
    ],
    workflow: [
      { step: '01', title: 'Eligibility & Audit Check', desc: 'Confirm physical/in-person customer contact details per Google Business Profile guidelines.' },
      { step: '02', title: 'Owner Account Setup', desc: 'Configure profile details cleanly inside the client’s Google account—never held by an agency.' },
      { step: '03', title: 'Direct Owner Verification', desc: 'Client completes Google video or postcard/phone verification directly.' },
      { step: '04', title: 'Services, Photos & Handover', desc: 'Add services, clean descriptions, photos, and honest ongoing review habits.' },
    ],
    benefits: [
      '100% compliance with Google Business Profile rules (online-only businesses do not qualify)',
      'Client owns the primary listing and can manage access anytime',
      'Clean alignment between GBP URL, business hours, phone number, and website footer',
      'Ethical review acquisition guidance — zero fake reviews or bought listings',
    ],
    faqs: [
      {
        question: 'Can an online-only business get a Google Business Profile?',
        answer: 'No. Under official Google guidelines, a business must make in-person contact with customers (at a storefront or by traveling to customers as a verified Service-Area Business). Purely online-only businesses do not qualify.',
      },
      {
        question: 'Who owns the Google Business Profile after setup?',
        answer: 'You do. We insist that the business owner owns the Primary Owner role and completes Google verification directly.',
      },
      {
        question: 'Can you guarantee #1 ranking on Google Maps?',
        answer: 'No. Local Map rankings depend on searcher distance, relevance, and prominence. We ensure your profile is accurate, complete, and guideline-safe.',
      },
      {
        question: 'Do you help clinics and hospitals organize doctor and department details?',
        answer: 'Yes, we structure primary categories, services, appointment links, and authentic clinic photos cleanly.',
      },
      {
        question: 'Should my website link match my Google Business Profile?',
        answer: 'Yes — consistent business name, phone, service area, and canonical website URL build clear trust across Google.',
      },
    ],
    relatedLinks: [
      { label: 'Basic SEO Services', path: '/services/seo/' },
      { label: 'Website Creation', path: '/services/website-creation/' },
      { label: 'View Portfolio Work', path: '/portfolio/' },
      { label: 'Contact EDITNSPOT', path: '/contact/' },
    ],
  },
  '/services/seo': {
    path: '/services/seo/',
    serviceName: 'Basic SEO for Business',
    eyebrow: 'Search Essentials SEO · On-Page, Technical & Local',
    heroTitle: 'Basic SEO Services for',
    heroHighlight: 'Small Business Websites',
    heroSub:
      'Foundational on-page, technical, and local SEO following Google Search Essentials — clean headings, metadata, Core Web Vitals, Search Console, sitemaps & structured data.',
    introTitle: 'Honest technical & on-page SEO foundations without black-hat shortcuts',
    introBody:
      'Most new websites fail on Google simply because pages are slow, titles duplicate across URLs, search crawlers see empty JavaScript shells, or sitemap/Search Console setup was skipped. EDITNSPOT cleans up your core technical structure and on-page signals so real buyers can discover you.',
    highlightStat: 'Starting from: [Confirm Starting Price] · Zero Spam, Search Essentials Only',
    categoryIds: ['cat-promotions', 'cat-foreign-clients', 'cat-ai-videos'],
    deliverables: [
      {
        title: 'Technical Crawl & Indexing Setup',
        detail: 'Clean robots.txt, accurate XML sitemap, self-referencing canonical URLs, 301 redirects, and real HTTP 404 hygiene.',
      },
      {
        title: 'On-Page Structure & Keyword Mapping',
        detail: 'One clear keyword intent per page, unique titles/descriptions, crisp H1–H3 hierarchy, image alt text & internal links.',
      },
      {
        title: 'Core Web Vitals & Mobile Tuning',
        detail: 'Sized WebP media, lazy-loaded video players, reduced layout shift (CLS), and clean mobile accessibility.',
      },
      {
        title: 'Schema.org + Search Console Handover',
        detail: 'Validated JSON-LD matching visible page copy plus Google Search Console & Bing Webmaster Tools submission.',
      },
    ],
    workflow: [
      { step: '01', title: 'Crawl & SERP Audit', desc: 'Inspect existing URLs, indexing blockers, title duplicates, and mobile speed metrics.' },
      { step: '02', title: 'Intent Mapping (No Cannibalization)', desc: 'Assign one primary keyword cluster cleanly to each service or guide URL.' },
      { step: '03', title: 'Technical & On-Page Fixes', desc: 'Apply clean HTML metadata, alt attributes, internal links, sitemap, and Schema markup.' },
      { step: '04', title: 'Verification & Review Plan', desc: 'Verify Search Console, submit sitemap.xml, and outline a realistic monthly check-in cadence.' },
    ],
    benefits: [
      'Strictly follows Google Search Essentials — zero doorway pages, keyword stuffing, or bought links',
      'Built natively by an engineer who understands React/Vite rendering and initial HTML delivery',
      'Clear tracking of real WhatsApp and enquiry leads instead of vanity guesses',
      'No unrealistic ranking guarantees — honest month-by-month clarity',
    ],
    faqs: [
      {
        question: 'Can you guarantee a #1 Google ranking?',
        answer: 'No ethical SEO engineer can guarantee #1 rankings. Google recommends being cautious of anyone promising guaranteed positions. We focus cleanly on indexing, structure, helpful content, and conversion clarity.',
      },
      {
        question: 'How long does basic SEO take to show traction?',
        answer: 'For a new domain, long-tail local queries typically gain early impressions in the first 1–3 months once indexed cleanly, followed by broader terms in months 3–6+.',
      },
      {
        question: 'Do I need monthly SEO forever?',
        answer: 'For small websites, a clean one-time foundation setup (plus publishing genuinely helpful updates occasionally) is often enough to start without heavy lock-in retainers.',
      },
      {
        question: 'Do you do special "AI SEO" tricks?',
        answer: 'No tricks. Clear structure, direct answers, verified business details, and crawlable HTML already power both Google Search and AI citations.',
      },
      {
        question: 'What happens after launch?',
        answer: 'You get a simple checklist to monitor Search Console coverage weekly and review query CTR opportunities monthly.',
      },
    ],
    relatedLinks: [
      { label: 'Content Writing Services', path: '/services/content-writing/' },
      { label: 'Google Business Profile Setup', path: '/services/google-business-profile/' },
      { label: 'Explore SEO & Creative Blog', path: '/blog/' },
      { label: 'Contact EDITNSPOT', path: '/contact/' },
    ],
  },
  '/photography-videography': {
    path: '/photography-videography/',
    serviceName: 'Photography & Videography',
    eyebrow: 'On-Location & Studio Visuals',
    heroTitle: 'Photography &',
    heroHighlight: 'Videography',
    heroSub:
      'On-location production for events, product shoots, restaurants, hospitality, and brand films — planned directly for post-production and colour grading.',
    introTitle: 'From on-set framing to final DaVinci colour finish',
    introBody:
      'Every frame captured on set is planned cleanly for vertical social reels, widescreen commercial promos, crisp thumbnails, and brand media libraries.',
    highlightStat: 'Starting from: [Confirm Starting Price] · Events, Food & Product Shoots',
    categoryIds: ['cat-photo-shoot', 'cat-event-reels', 'cat-food-restaurant', 'cat-essential'],
    deliverables: [
      {
        title: 'Event & Celebration Videography',
        detail: 'Dynamic stage coverage, candid guest moments, and vertical highlight reels.',
      },
      {
        title: 'Product & Brand Photo Shoots',
        detail: 'Styled product visuals and portraits ready for website cards and ad campaigns.',
      },
      {
        title: 'Food, Cafe & Hospitality Visuals',
        detail: 'Appetizing detail shots, speed-ramped motion, and warm colour grading.',
      },
      {
        title: 'Post-Production & Retouching Included',
        detail: 'Photoshop retouching, thumbnail selection, sound design, and 4K finishing.',
      },
    ],
    workflow: [
      { step: '01', title: 'Shot List & Lookbook', desc: 'Plan key frames, vertical reel compositions, and lighting needs before shoot day.' },
      { step: '02', title: 'Production Capture', desc: 'Capture multi-angle b-roll, crisp portraits, and clean ambience audio on location.' },
      { step: '03', title: 'Selection, Retouch & Grade', desc: 'Curate hero stills and balance skin tones & product colours in DaVinci Resolve.' },
      { step: '04', title: 'Ready-to-Post Delivery', desc: 'Deliver crisp stills plus edited vertical reels ready for social & web use.' },
    ],
    benefits: [
      'Unified shoot-to-edit workflow with zero disconnect between camera and editor',
      'Framed for both 9:16 social reels and 16:9 widescreen hero placements',
      'Clean WebP delivery ready for fast website embedding',
    ],
    faqs: [
      {
        question: 'Can I book shooting and reel editing together?',
        answer: 'Yes. Booking shoot and post-production together ensures footage is framed specifically for high-retention reels.',
      },
      {
        question: 'Can you edit raw footage we already recorded?',
        answer: 'Yes — we also edit existing multi-cam or photography-studio footage into finished reels and highlight films.',
      },
    ],
    relatedLinks: [
      { label: 'Video Editing Services', path: '/services/video-editing/' },
      { label: 'Watch Event & Food Reels', path: '/portfolio/' },
      { label: 'Contact EDITNSPOT', path: '/contact/' },
    ],
  },
};

export { BLOG_CATEGORIES, BLOG_POSTS } from './blogData';

export const SEO_PILLARS = [
  {
    id: 'on-page',
    badge: 'On-Page SEO',
    title: 'Semantic Structure & Intent Copy',
    detail: 'Dedicated service URLs, clean H1–H3 hierarchy, human-readable titles, meta descriptions, image alt attributes, and contextual internal links.',
  },
  {
    id: 'technical',
    badge: 'Technical SEO',
    title: 'Core Web Vitals, Initial HTML & Schema',
    detail: 'Prerendered HTML content delivery, single SITE_URL canonicals, lazy WebP & Wistia media, XML sitemap, real 404s, and Schema.org JSON-LD.',
  },
  {
    id: 'local',
    badge: 'Local SEO',
    title: 'Compliant Google Business Profile & Regional Clarity',
    detail: 'Guideline-safe Maps setup with client ownership, transparent India/Singapore/Global service positioning, and visible contact consistency.',
  },
  {
    id: 'off-page',
    badge: 'Off-Page SEO',
    title: 'Entity Trust & Genuine Citations',
    detail: 'Consistent brand profiles on Instagram & LinkedIn, verified author details, honest client review requests, and zero bought backlinks.',
  },
];
