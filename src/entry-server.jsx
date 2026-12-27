import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import VideoEditingPortfolio from './VideoEditingPortfolio';
import { SeoCollectorContext } from './components/SeoHead';
import OurServices from './components/OurServices';
import Logo3DCarousel from './components/Logo3DCarousel';
import TestimonialRingSection from './components/TestimonialRingSection';
import EditNSpot from './components/EditNSpot';
import ExperienceTimeline from './components/ExperienceTimeline';
import ClientsSection from './components/ClientsSection';
import VideoTestimonials from './components/VideoTestimonials';
import InlineClientsRoute from './components/InlineClientsRoute';
import ClosingCTA from './components/ClosingCTA';
import ServiceDetailPage from './pages/ServiceDetailPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
import { BLOG_POSTS } from './data/blogData';
import { SITE_URL, ALLOW_INDEXING_BUILD } from './config/siteConfig';

const SSR_PAGES = {
  OurServices,
  Logo3DCarousel,
  TestimonialRingSection,
  EditNSpot,
  ExperienceTimeline,
  ClientsSection,
  VideoTestimonials,
  InlineClientsRoute,
  ClosingCTA,
  ServiceDetailPage,
  AboutPage,
  BlogPage,
  BlogPostPage,
  ContactPage,
  LegalPage,
  NotFoundPage,
};

export function getPrerenderRoutes() {
  const staticRoutes = [
    '/',
    '/services/',
    '/services/video-editing/',
    '/services/content-writing/',
    '/services/website-development/',
    '/services/website-creation/',
    '/services/social-media-marketing/',
    '/services/google-business-profile/',
    '/services/seo/',
    '/photography-videography/',
    '/portfolio/',
    '/about/',
    '/testimonials/',
    '/clients/',
    '/contact/',
    '/blog/',
    ...BLOG_POSTS.map((p) => `/blog/${p.slug}/`),
    '/privacy-policy/',
    '/terms/',
  ];
  return staticRoutes;
}

export function renderRoute(pathname) {
  const head = {
    title: 'EDITNSPOT',
    description: '',
    robots: 'noindex, nofollow',
    keywords: '',
    canonical: '',
    ogType: 'website',
    ogImage: '',
    articleData: null,
    jsonLd: '',
  };

  const appHtml = renderToString(
    <SeoCollectorContext.Provider value={head}>
      <StaticRouter location={pathname}>
        <VideoEditingPortfolio ssrPages={SSR_PAGES} />
      </StaticRouter>
    </SeoCollectorContext.Provider>
  );

  return { appHtml, head, siteUrl: SITE_URL, allowIndexing: ALLOW_INDEXING_BUILD };
}
