import React, { createContext, useContext, useEffect } from 'react';
import {
  canonicalForPath,
  getRobotsContent,
  normalizeRouteKey,
  SITE_URL,
  toSubfolderPath,
} from '../config/siteConfig';
import { ROUTE_META } from '../data/siteRoutes';

export const SeoCollectorContext = createContext(null);

function upsertMeta(attrName, attrValue, content) {
  if (typeof document === 'undefined' || !content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href, extraAttrs = {}) {
  if (typeof document === 'undefined' || !href) return;
  const selector = extraAttrs.hreflang
    ? `link[rel="${rel}"][hreflang="${extraAttrs.hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    Object.entries(extraAttrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead({
  pathname = '/',
  title,
  description,
  keywords,
  image,
  ogType,
  noindex = false,
  breadcrumbsOverride,
  serviceSchema,
  faqs = [],
  blogPosts = [],
  articleData = null,
}) {
  const collector = useContext(SeoCollectorContext);
  const routeKey = normalizeRouteKey(pathname);
  const meta = ROUTE_META[routeKey] || ROUTE_META['/'];
  const effectiveTitle = title || meta.seoTitle;
  const effectiveDesc = description || meta.seoDescription;
  const effectiveOgType = ogType || (articleData ? 'article' : meta.ogType || 'website');
  const canonicalUrl = canonicalForPath(routeKey);
  const ogImage = image ? `${SITE_URL}${image}` : `${SITE_URL}/naveen-portrait.jpg`;
  const crumbs = breadcrumbsOverride || meta.breadcrumbs || [];
  const runtimeHost = typeof window !== 'undefined' ? window.location.hostname : '';
  const robotsContent = getRobotsContent(routeKey, {
    forceNoindex: noindex,
    runtimeHostname: runtimeHost,
  });

  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'EDITNSPOT',
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/naveen-portrait.jpg`,
      image: ogImage,
      description:
        'EDITNSPOT by Naveen — Video Editing, Content Writing, Website Development, Website Creation, Google Business Profile Setup & Basic SEO serving India, Singapore, and global remote clients.',
      founder: {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Naveen',
        jobTitle: 'Founder, Video Editor & Web Developer',
        sameAs: [
          'https://www.instagram.com/naveen_pedia?jplx=cGlsNjBuYXJ2bnBv',
          'https://www.instagram.com/_naveen_.efx_/',
          'https://www.linkedin.com/in/naveen-kumar-68206531b',
        ],
      },
      email: 'professionaleditor152@gmail.com',
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Country', name: 'Singapore' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
      knowsAbout: [
        'Video Editing',
        'Content Writing',
        'Website Development',
        'Website Creation',
        'Social Media Marketing',
        'Google Business Profile Setup',
        'Basic SEO',
      ],
      sameAs: [
        'https://www.instagram.com/naveen_pedia?jplx=cGlsNjBuYXJ2bnBv',
        'https://www.instagram.com/_naveen_.efx_/',
        'https://www.linkedin.com/in/naveen-kumar-68206531b',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'EDITNSPOT',
      publisher: { '@id': `${SITE_URL}/#organization` },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/blog/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: effectiveTitle,
      description: effectiveDesc,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  ];

  if (crumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.label,
        item: `${SITE_URL}${toSubfolderPath(crumb.path)}`,
      })),
    });
  }

  if (serviceSchema) {
    graph.push({
      '@type': 'Service',
      name: serviceSchema.name,
      description: serviceSchema.description,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: ['India', 'Tamil Nadu', 'Singapore', 'Worldwide'],
      url: canonicalUrl,
    });
  }

  if (Array.isArray(blogPosts) && blogPosts.length > 0) {
    graph.push({
      '@type': 'Blog',
      name: 'EDITNSPOT Blog & Creative Growth Insights',
      url: `${SITE_URL}/blog/`,
      publisher: { '@id': `${SITE_URL}/#organization` },
      blogPost: blogPosts.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.title,
        description: p.excerpt,
        datePublished: p.publishedAt,
        dateModified: p.updatedAt || p.publishedAt,
        url: `${SITE_URL}/blog/${p.slug}/`,
        image: `${SITE_URL}${p.thumb}`,
        author: { '@id': `${SITE_URL}/#person` },
      })),
    });
  }

  if (articleData) {
    graph.push({
      '@type': 'BlogPosting',
      mainEntityOfPage: canonicalUrl,
      headline: articleData.title,
      description: articleData.seoDescription || articleData.excerpt,
      image: `${SITE_URL}${articleData.thumb}`,
      datePublished: articleData.publishedAt,
      dateModified: articleData.updatedAt || articleData.publishedAt,
      articleSection: articleData.category,
      keywords: Array.isArray(articleData.tags) ? articleData.tags.join(', ') : '',
      author: { '@id': `${SITE_URL}/#person` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    });
  }

  const jsonLdString = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });

  // Collect metadata during static SSR prerender so initial HTML contains complete <head>.
  if (collector && !noindex) {
    collector.title = effectiveTitle;
    collector.description = effectiveDesc;
    collector.robots = robotsContent;
    collector.keywords = keywords || '';
    collector.canonical = canonicalUrl;
    collector.ogType = effectiveOgType;
    collector.ogImage = ogImage;
    collector.articleData = articleData;
    collector.jsonLd = jsonLdString;
  } else if (collector && noindex) {
    collector.title = effectiveTitle;
    collector.description = effectiveDesc;
    collector.robots = 'noindex, nofollow';
    collector.canonical = canonicalUrl;
    collector.ogType = 'website';
    collector.ogImage = ogImage;
    collector.jsonLd = '';
  }

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = effectiveTitle;

    upsertMeta('name', 'description', effectiveDesc);
    upsertMeta('name', 'robots', robotsContent);
    upsertMeta('name', 'author', 'Naveen — EDITNSPOT');
    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }

    if (!noindex) {
      upsertLink('canonical', canonicalUrl);
      upsertLink('alternate', canonicalUrl, { hreflang: 'en' });
      upsertLink('alternate', canonicalUrl, { hreflang: 'x-default' });
    }

    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:site_name', 'EDITNSPOT');
    upsertMeta('property', 'og:type', effectiveOgType);
    upsertMeta('property', 'og:title', effectiveTitle);
    upsertMeta('property', 'og:description', effectiveDesc);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', ogImage);

    if (articleData) {
      upsertMeta('property', 'article:published_time', articleData.publishedAt);
      upsertMeta('property', 'article:modified_time', articleData.updatedAt || articleData.publishedAt);
      upsertMeta('property', 'article:section', articleData.category);
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', effectiveTitle);
    upsertMeta('name', 'twitter:description', effectiveDesc);
    upsertMeta('name', 'twitter:image', ogImage);

    let ld = document.querySelector('script[data-seo-ld="true"]');
    if (!noindex) {
      if (!ld) {
        ld = document.createElement('script');
        ld.type = 'application/ld+json';
        ld.setAttribute('data-seo-ld', 'true');
        document.head.appendChild(ld);
      }
      ld.textContent = jsonLdString;
    } else if (ld) {
      ld.remove();
    }
  }, [
    effectiveTitle,
    effectiveDesc,
    effectiveOgType,
    canonicalUrl,
    ogImage,
    keywords,
    robotsContent,
    noindex,
    jsonLdString,
    articleData,
    faqs,
  ]);

  return null;
}
