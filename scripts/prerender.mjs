import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const SSR_OUT_DIR = path.resolve(ROOT_DIR, '.ssr-dist');

function escapeAttr(val) {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(val) {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectHeadAndApp(templateHtml, routePath, { appHtml, head }) {
  let html = templateHtml;

  // Replace root placeholder with rendered initial HTML
  html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  // Replace base title & description
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(head.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(head.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta name="robots" content="${escapeAttr(head.robots)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(head.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(head.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/?>/i,
    `<meta property="og:type" content="${escapeAttr(head.ogType || 'website')}" />`
  );

  const extraHeadTags = [];
  if (head.keywords) {
    extraHeadTags.push(`<meta name="keywords" content="${escapeAttr(head.keywords)}" />`);
  }
  if (routePath !== '/404' && head.canonical) {
    extraHeadTags.push(`<link rel="canonical" href="${escapeAttr(head.canonical)}" />`);
    extraHeadTags.push(`<link rel="alternate" hreflang="en" href="${escapeAttr(head.canonical)}" />`);
    extraHeadTags.push(`<link rel="alternate" hreflang="x-default" href="${escapeAttr(head.canonical)}" />`);
    extraHeadTags.push(`<meta property="og:url" content="${escapeAttr(head.canonical)}" />`);
  }
  if (head.ogImage) {
    extraHeadTags.push(`<meta property="og:image" content="${escapeAttr(head.ogImage)}" />`);
    extraHeadTags.push(`<meta name="twitter:image" content="${escapeAttr(head.ogImage)}" />`);
  }
  extraHeadTags.push(`<meta property="og:locale" content="en_US" />`);
  extraHeadTags.push(`<meta property="og:site_name" content="EDITNSPOT" />`);
  extraHeadTags.push(`<meta name="twitter:card" content="summary_large_image" />`);
  extraHeadTags.push(`<meta name="twitter:title" content="${escapeAttr(head.title)}" />`);
  extraHeadTags.push(`<meta name="twitter:description" content="${escapeAttr(head.description)}" />`);

  if (head.articleData) {
    if (head.articleData.publishedAt) {
      extraHeadTags.push(`<meta property="article:published_time" content="${escapeAttr(head.articleData.publishedAt)}" />`);
    }
    if (head.articleData.updatedAt || head.articleData.publishedAt) {
      extraHeadTags.push(
        `<meta property="article:modified_time" content="${escapeAttr(head.articleData.updatedAt || head.articleData.publishedAt)}" />`
      );
    }
    if (head.articleData.category) {
      extraHeadTags.push(`<meta property="article:section" content="${escapeAttr(head.articleData.category)}" />`);
    }
  }

  if (head.jsonLd) {
    const safeJson = head.jsonLd.replace(/<\//g, '<\\/');
    extraHeadTags.push(`<script type="application/ld+json" data-seo-ld="true">${safeJson}</script>`);
  }

  html = html.replace('</head>', `    ${extraHeadTags.join('\n    ')}\n  </head>`);
  return html;
}

function buildSitemapXml(siteUrl, routes) {
  const today = new Date().toISOString().slice(0, 10);
  const items = routes.map((route) => {
    const priority =
      route === '/'
        ? '1.0'
        : route.startsWith('/services/') || route === '/services/' || route === '/portfolio/' || route === '/blog/'
        ? '0.9'
        : route === '/privacy-policy/' || route === '/terms/'
        ? '0.4'
        : '0.8';
    const changefreq = route === '/' || route.startsWith('/services/') || route === '/blog/' ? 'weekly' : 'monthly';
    return `  <url>\n    <loc>${siteUrl}${route}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items.join('\n')}\n</urlset>\n`;
}

function buildRobotsTxt(siteUrl, allowIndexing) {
  if (!allowIndexing) {
    return `User-agent: *\nDisallow: /\n`;
  }
  return `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

async function run() {
  const baseTemplatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(baseTemplatePath)) {
    throw new Error('dist/index.html missing — run `vite build` before prerendering.');
  }
  const baseTemplate = fs.readFileSync(baseTemplatePath, 'utf8');

  await build({
    root: ROOT_DIR,
    logLevel: 'silent',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: '.ssr-dist',
      emptyOutDir: true,
      rollupOptions: {
        output: {
          entryFileNames: 'entry-server.mjs',
        },
      },
    },
  });

  try {
    const serverEntryUrl = pathToFileURL(path.join(SSR_OUT_DIR, 'entry-server.mjs')).href;
    const { getPrerenderRoutes, renderRoute } = await import(serverEntryUrl);
    const routes = getPrerenderRoutes();

    let resolvedSiteUrl = 'https://www.naveenvideoeditor.com';
    let resolvedAllowIndexing = false;

    for (const route of routes) {
      const rendered = renderRoute(route);
      resolvedSiteUrl = rendered.siteUrl;
      resolvedAllowIndexing = rendered.allowIndexing;

      const fullHtml = injectHeadAndApp(baseTemplate, route, rendered);
      const cleanRel = route === '/' ? '' : route.replace(/^\/+|\/+$/g, '');
      const outDir = cleanRel ? path.join(DIST_DIR, cleanRel) : DIST_DIR;
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'index.html'), fullHtml, 'utf8');
    }

    // Real 404.html (always noindex)
    const notFoundRendered = renderRoute('/404');
    notFoundRendered.head.robots = 'noindex, nofollow';
    notFoundRendered.head.jsonLd = '';
    const notFoundHtml = injectHeadAndApp(baseTemplate, '/404', notFoundRendered);
    fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

    // Sync sitemap.xml and robots.txt for both dist/ and public/
    const sitemapXml = buildSitemapXml(resolvedSiteUrl, routes);
    const robotsTxt = buildRobotsTxt(resolvedSiteUrl, resolvedAllowIndexing);
    fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
    fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
    fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');
    fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), robotsTxt, 'utf8');

    console.log(
      `✓ Prerendered ${routes.length} routes + 404.html (SITE_URL=${resolvedSiteUrl}, ALLOW_INDEXING=${resolvedAllowIndexing})`
    );
  } finally {
    fs.rmSync(SSR_OUT_DIR, { recursive: true, force: true });
  }
  process.exit(0);
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
