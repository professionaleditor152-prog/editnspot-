import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useCmsSnapshot } from '@cms/cmsStore';
import { sanitizeRichHtml } from '@cms/imageUtils';
import { loadWistiaPlayerScript } from '@cms/wistiaLoader';
import VideoPlayer from '@cms/VideoPlayer';
import { normalizeRouteKey } from './config/siteConfig';
import TopBar from './components/TopBar';
import Hero from './components/Hero';
import NumbersStrip from './components/NumbersStrip';
import BottomNav from './components/BottomNav';
import SiteFooter from './components/SiteFooter';
import SeoHead from './components/SeoHead';
import Breadcrumbs from './components/Breadcrumbs';
import { CINEMA_ACTOR_LOGOS, SEED_CLIENTS, SEED_INDUSTRIES } from './data/seed';
import { BLOG_POSTS, ROUTE_META, SERVICE_NAV_ITEMS, SERVICE_PAGE_DATA } from './data/siteRoutes';
import './styles/Landing.css';
import './styles/sections.css';

const LazyOurServices = lazy(() => import('./components/OurServices'));
const LazyLogo3DCarousel = lazy(() => import('./components/Logo3DCarousel'));
const LazyTestimonialRingSection = lazy(() => import('./components/TestimonialRingSection'));
const LazyEditNSpot = lazy(() => import('./components/EditNSpot'));
const LazyExperienceTimeline = lazy(() => import('./components/ExperienceTimeline'));
const LazyClientsSection = lazy(() => import('./components/ClientsSection'));
const LazyVideoTestimonials = lazy(() => import('./components/VideoTestimonials'));
const LazyInlineClientsRoute = lazy(() => import('./components/InlineClientsRoute'));
const LazyClosingCTA = lazy(() => import('./components/ClosingCTA'));
const LazyVideoModal = lazy(() => import('./components/VideoModal'));
const LazyServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const LazyAboutPage = lazy(() => import('./pages/AboutPage'));
const LazyBlogPage = lazy(() => import('./pages/BlogPage'));
const LazyBlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const LazyContactPage = lazy(() => import('./pages/ContactPage'));
const LazyLegalPage = lazy(() => import('./pages/LegalPage'));
const LazyNotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function VideoEditingPortfolio({ onBack, ssrPages = null }) {
  const OurServices = ssrPages?.OurServices || LazyOurServices;
  const Logo3DCarousel = ssrPages?.Logo3DCarousel || LazyLogo3DCarousel;
  const TestimonialRingSection = ssrPages?.TestimonialRingSection || LazyTestimonialRingSection;
  const EditNSpot = ssrPages?.EditNSpot || LazyEditNSpot;
  const ExperienceTimeline = ssrPages?.ExperienceTimeline || LazyExperienceTimeline;
  const ClientsSection = ssrPages?.ClientsSection || LazyClientsSection;
  const VideoTestimonials = ssrPages?.VideoTestimonials || LazyVideoTestimonials;
  const InlineClientsRoute = ssrPages?.InlineClientsRoute || LazyInlineClientsRoute;
  const ClosingCTA = ssrPages?.ClosingCTA || LazyClosingCTA;
  const VideoModal = LazyVideoModal;
  const ServiceDetailPage = ssrPages?.ServiceDetailPage || LazyServiceDetailPage;
  const AboutPage = ssrPages?.AboutPage || LazyAboutPage;
  const BlogPage = ssrPages?.BlogPage || LazyBlogPage;
  const BlogPostPage = ssrPages?.BlogPostPage || LazyBlogPostPage;
  const ContactPage = ssrPages?.ContactPage || LazyContactPage;
  const LegalPage = ssrPages?.LegalPage || LazyLegalPage;
  const NotFoundPage = ssrPages?.NotFoundPage || LazyNotFoundPage;

  const { snapshot } = useCmsSnapshot();
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = normalizeRouteKey(location.pathname);
  const routeMeta = ROUTE_META[pathname];
  const pageSlug = routeMeta?.pageSlug || 'home';

  useEffect(() => {
    if (location.hash && pathname === '/') {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, location.hash]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const warmAll = () => {
      loadWistiaPlayerScript().catch(() => {});
      import('./pages/ServiceDetailPage');
      import('./pages/AboutPage');
      import('./pages/BlogPage');
      import('./pages/BlogPostPage');
      import('./pages/ContactPage');
      import('./pages/LegalPage');
      import('./components/VideoModal');
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(warmAll, { timeout: 1500 });
      return () => window.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(warmAll, 900);
    return () => window.clearTimeout(t);
  }, []);

  const theme = snapshot.site_settings.theme;

  useEffect(() => {
    if (typeof document === 'undefined' || !theme) return;
    const families = Array.from(new Set([theme.displayFont, theme.bodyFont, theme.monoFont].filter(Boolean)));
    const href = `https://fonts.googleapis.com/css2?${families
      .map((f) => `family=${encodeURIComponent(f)}:wght@400;500;600;700`)
      .join('&')}&display=swap`;
    let link = document.querySelector('link[data-cms-fonts="true"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'stylesheet';
      link.media = 'print';
      link.onload = () => {
        link.media = 'all';
      };
      link.setAttribute('data-cms-fonts', 'true');
      document.head.appendChild(link);
    }
    if (link.href !== href) link.href = href;
  }, [theme]);

  const handleBack = useCallback(() => {
    if (pathname !== '/') {
      if (window.history.length > 1) {
        navigate(-1);
      } else {
        navigate('/');
      }
      return;
    }
    if (typeof onBack === 'function') {
      onBack();
    } else {
      window.history.back();
    }
  }, [pathname, navigate, onBack]);

  const [modalState, setModalState] = useState({
    isOpen: false,
    items: [],
    index: 0,
  });

  const handleOpenModal = useCallback((items, index = 0) => {
    if (!items || !items.length) return;
    setModalState({
      isOpen: true,
      items,
      index: Math.max(0, Math.min(index, items.length - 1)),
    });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const handleNavigateModal = useCallback((nextIndex) => {
    setModalState((prev) => ({
      ...prev,
      index: Math.max(0, Math.min(nextIndex, prev.items.length - 1)),
    }));
  }, []);

  const settings = useMemo(() => {
    const s = snapshot.site_settings;
    return {
      siteName: s.site_name,
      logoUrl: s.logo_url,
      heroEyebrow: s.hero_eyebrow,
      heroTitleHtml: s.hero_title_html,
      heroSub: s.hero_sub,
      heroBtn1: s.hero_btn1,
      heroBtn2: s.hero_btn2,
      heroVideoId: s.hero_video_id,
      showreelEyebrow: s.showreel_eyebrow,
      showreelTitle: s.showreel_title,
      showreelSub: s.showreel_sub,
      portfolioEyebrow: s.portfolio_eyebrow,
      portfolioTitle: s.portfolio_title,
      canvaUrl: s.canva_url,
      clientsSub: s.clients_sub,
      ctaEyebrow: s.cta_eyebrow,
      ctaTitle: s.cta_title,
      ctaSub: s.cta_sub,
      whatsapp: s.whatsapp,
      phone: s.phone,
      whatsappText: s.whatsapp_text,
      email: s.email,
      footerText: s.footer_text,
    };
  }, [snapshot.site_settings]);

  const numbers = useMemo(
    () => [...snapshot.stats].filter((s) => s.published).sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.stats]
  );

  const workCategories = useMemo(
    () => [...snapshot.work_categories].filter((c) => c.published).sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.work_categories]
  );

  const works = useMemo(
    () => [...snapshot.works].filter((w) => w.published).sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.works]
  );

  const skillCategories = useMemo(
    () => [...snapshot.skill_categories].filter((c) => c.active).sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.skill_categories]
  );

  const skills = useMemo(
    () => [...snapshot.skills].filter((s) => s.published).sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.skills]
  );

  const experience = useMemo(
    () => [...snapshot.about_blocks].filter((a) => a.published).sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.about_blocks]
  );

  const packages = useMemo(
    () => [...snapshot.packages].filter((p) => p.published).sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.packages]
  );

  const testimonials = useMemo(
    () => [...snapshot.testimonials].filter((t) => t.published).sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.testimonials]
  );

  const socialLinks = useMemo(
    () => [...snapshot.social_links].filter((l) => l.published).sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.social_links]
  );

  const homePageSections = useMemo(() => {
    const pg = snapshot.pages.find((p) => p.slug === 'home');
    if (!pg) return [];
    return snapshot.sections
      .filter((s) => (s.page_id === pg.id || s.page_id === `page-${pg.slug}`) && s.visible)
      .sort((a, b) => a.sort_order - b.sort_order);
  }, [snapshot.pages, snapshot.sections]);

  const themeStyle = {
    '--bg': theme.bg,
    '--surface': theme.surface,
    '--accent': theme.accent,
    '--ink': theme.ink,
    '--radius': `${theme.radius}px`,
    '--font-display': `"${theme.displayFont}", sans-serif`,
    '--font-sans': `"${theme.bodyFont}", system-ui, sans-serif`,
    backgroundColor: theme.bg,
    color: theme.ink,
    fontFamily: `"${theme.bodyFont}", system-ui, sans-serif`,
  };

  const renderHomeSection = (sec) => {
    switch (sec.type) {
      case 'hero':
        return <Hero key={sec.id} settings={settings} clients={SEED_CLIENTS} />;
      case 'stats':
        return <NumbersStrip key={sec.id} numbers={numbers} />;
      case 'our_services':
        return (
          <Suspense key={sec.id} fallback={<div className="os-lazy-fallback" aria-hidden="true" />}>
            <OurServices settings={settings} />
          </Suspense>
        );
      case 'works_grid':
        return (
          <React.Fragment key={sec.id}>
            <TestimonialRingSection
              testimonials={testimonials}
              videos={snapshot.videos}
              onOpenModal={handleOpenModal}
            />
            <EditNSpot
              settings={settings}
              categories={workCategories}
              works={works}
              videos={snapshot.videos}
              onOpenModal={handleOpenModal}
            />
          </React.Fragment>
        );
      case 'skills_grid':
        return (
          <ExperienceTimeline
            key={sec.id}
            experience={experience}
            skills={skills}
            skillCategories={skillCategories}
            videos={snapshot.videos}
            phone={settings.phone}
            onOpenModal={handleOpenModal}
          />
        );
      case 'video_strip': {
        const stripVideos = snapshot.videos.filter((v) => v.published && v.status === 'ready').slice(0, 4);
        return (
          <section key={sec.id} className="ve-section">
            <div className="ve-container">
              <div className="ve-center-header">
                {sec.eyebrow && <p className="ve-eyebrow">{sec.eyebrow}</p>}
                {sec.title && <h2 className="ve-section-title">{sec.title}</h2>}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
                {stripVideos.map((v) => (
                  <div key={v.id} className="ve-glass-card" style={{ padding: '12px' }}>
                    <VideoPlayer video={v} />
                    <div style={{ marginTop: '10px', fontWeight: 600 }}>{v.title}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      }
      case 'testimonials_hall':
        return (
          <React.Fragment key={sec.id}>
            <ClientsSection
              settings={settings}
              clients={SEED_CLIENTS}
              industries={SEED_INDUSTRIES}
              onOpenModal={handleOpenModal}
            />
            <VideoTestimonials
              testimonials={testimonials}
              clients={SEED_CLIENTS}
              videos={snapshot.videos}
              onOpenModal={handleOpenModal}
              showRing={false}
            />
          </React.Fragment>
        );
      case 'packages':
        return (
          <section key={sec.id} id="packages" className="ve-section">
            <div className="ve-container">
              <div className="ve-center-header">
                <p className="ve-eyebrow">{sec.eyebrow || 'Retainers'}</p>
                <h2 className="ve-section-title">{sec.title || 'Editing Packages'}</h2>
                {sec.subtitle && <p className="ve-sub">{sec.subtitle}</p>}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
                {packages.map((pkg) => (
                  <article key={pkg.id} className="ve-glass-card" style={{ padding: '24px', borderColor: pkg.featured ? 'var(--accent)' : undefined }}>
                    <h3 style={{ margin: '0 0 8px', fontSize: '20px' }}>{pkg.name}</h3>
                    <div style={{ fontSize: '28px', fontWeight: 700, color: 'var(--accent)' }}>
                      {pkg.price_label}{' '}
                      <span style={{ fontSize: '13px', fontWeight: 400, color: 'var(--muted)' }}>{pkg.billing_note}</span>
                    </div>
                    {pkg.description && <p style={{ fontSize: '14px', color: 'var(--muted)', margin: '10px 0' }}>{pkg.description}</p>}
                    <ul style={{ margin: '14px 0', paddingLeft: '18px', fontSize: '14px', lineHeight: 1.7 }}>
                      {(pkg.features || []).map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                    {pkg.video_id && (
                      <div style={{ marginTop: '12px' }}>
                        <VideoPlayer videoId={pkg.video_id} />
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
        );
      case 'faq':
        return (
          <section key={sec.id} className="ve-section">
            <div className="ve-container" style={{ maxWidth: '780px' }}>
              <div className="ve-center-header">
                {sec.eyebrow && <p className="ve-eyebrow">{sec.eyebrow}</p>}
                <h2 className="ve-section-title">{sec.title || 'FAQ'}</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {(sec.content?.faqs || []).map((faq, i) => (
                  <details key={i} className="ve-glass-card" style={{ padding: '16px 20px' }}>
                    <summary style={{ cursor: 'pointer', fontWeight: 600 }}>{faq.question}</summary>
                    <p style={{ margin: '10px 0 0', color: 'var(--muted)', lineHeight: 1.6 }}>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        );
      case 'rich_text':
        return (
          <section key={sec.id} className="ve-section">
            <div className="ve-container" style={{ maxWidth: '820px' }}>
              {sec.eyebrow && <p className="ve-eyebrow">{sec.eyebrow}</p>}
              {sec.title && <h2 className="ve-section-title">{sec.title}</h2>}
              {sec.content?.richHtml && (
                <div
                  style={{ lineHeight: 1.7, color: 'var(--muted)', marginTop: '12px' }}
                  dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(sec.content.richHtml) }}
                />
              )}
              {sec.video_id && (
                <div style={{ marginTop: '20px' }}>
                  <VideoPlayer videoId={sec.video_id} />
                </div>
              )}
            </div>
          </section>
        );
      case 'cta':
      default:
        return <ClosingCTA key={sec.id} settings={settings} socialLinks={socialLinks} />;
    }
  };

  const renderHomeContent = () => {
    const hasExplicitHero = homePageSections.some((s) => s.type === 'hero');
    const hasExplicitServices = homePageSections.some((s) => s.type === 'our_services');
    const allowHero = snapshot.site_settings?.show_sections?.hero !== false;
    const out = [];
    if (!hasExplicitHero && allowHero) {
      out.push(<Hero key="hero-auto" settings={settings} clients={SEED_CLIENTS} />);
    }
    let inserted = false;
    for (const sec of homePageSections) {
      out.push(renderHomeSection(sec));
      if (!hasExplicitServices && !inserted && (sec.type === 'stats' || sec.type === 'hero')) {
        out.push(
          <Suspense key="our-services-auto" fallback={<div className="os-lazy-fallback" aria-hidden="true" />}>
            <OurServices settings={settings} />
          </Suspense>
        );
        inserted = true;
      }
    }
    if (!hasExplicitServices && !inserted) {
      const insertAt = !hasExplicitHero && allowHero ? 1 : 0;
      out.splice(
        insertAt,
        0,
        <Suspense key="our-services-auto" fallback={<div className="os-lazy-fallback" aria-hidden="true" />}>
          <OurServices settings={settings} />
        </Suspense>
      );
    }
    return out;
  };

  const activeServiceData = SERVICE_PAGE_DATA[pathname];

  return (
    <div
      className={`ve-page ${theme.animationsEnabled === false ? 've-no-animations' : ''}`}
      data-cms-animations={String(Boolean(theme.animationsEnabled))}
      style={themeStyle}
    >
      {routeMeta && !pathname.startsWith('/blog/') && (
        <SeoHead
          pathname={pathname}
          serviceSchema={
            activeServiceData
              ? { name: activeServiceData.serviceName, description: activeServiceData.heroSub }
              : undefined
          }
          faqs={activeServiceData?.faqs || []}
          blogPosts={pathname === '/blog' ? BLOG_POSTS : []}
        />
      )}

      <TopBar pathname={pathname} onBack={handleBack} />

      <main className={pathname === '/' ? undefined : 've-subpage'} data-page-slug={pageSlug}>
        <Suspense fallback={<div style={{ minHeight: '60vh' }} aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<>{renderHomeContent()}</>} />

            <Route path="/video-editing/*" element={<Navigate to="/services/video-editing/" replace />} />
            <Route path="/website-development/*" element={<Navigate to="/services/website-development/" replace />} />
            <Route path="/digital-marketing/*" element={<Navigate to="/services/seo/" replace />} />

            {[
              '/services/video-editing',
              '/services/content-writing',
              '/services/website-development',
              '/services/website-creation',
              '/services/social-media-marketing',
              '/services/google-business-profile',
              '/services/seo',
              '/photography-videography',
            ].map((sp) => (
              <Route
                key={sp}
                path={sp}
                element={
                  <ServiceDetailPage
                    pathname={sp}
                    settings={settings}
                    works={works}
                    videos={snapshot.videos}
                    testimonials={testimonials}
                    socialLinks={socialLinks}
                    onOpenModal={handleOpenModal}
                  />
                }
              />
            ))}

            <Route
              path="/portfolio"
              element={
                <div className="ve-route-view">
                  <Breadcrumbs pathname="/portfolio" />
                  <section className="ve-sp-hero" style={{ paddingBottom: '28px' }}>
                    <div className="ve-container">
                      <p className="ve-eyebrow">{settings.portfolioEyebrow || 'The full collection'}</p>
                      <h1 className="ve-h1">
                        Naveen&apos;s <em>Work Pedia</em>
                      </h1>
                      <p className="ve-sub" style={{ margin: '12px auto 0' }}>
                        41+ Wistia-hosted edits across 11 categories — reels, cinema stars, events, speed ramps,
                        commercials, AI &amp; shop promos.
                      </p>
                    </div>
                  </section>
                  <TestimonialRingSection
                    testimonials={testimonials}
                    videos={snapshot.videos}
                    onOpenModal={handleOpenModal}
                  />
                  <EditNSpot
                    settings={settings}
                    categories={workCategories}
                    works={works}
                    videos={snapshot.videos}
                    onOpenModal={handleOpenModal}
                  />
                  <ClosingCTA settings={settings} socialLinks={socialLinks} />
                </div>
              }
            />

            <Route
              path="/services"
              element={
                <div className="ve-route-view">
                  <Breadcrumbs pathname="/services" />
                  <section className="ve-sp-hero" style={{ paddingBottom: '36px' }}>
                    <div className="ve-container">
                      <p className="ve-eyebrow">Studio Capabilities</p>
                      <h1 className="ve-h1">
                        Services &amp; <em>Craft</em>
                      </h1>
                      <p className="ve-sub" style={{ margin: '12px auto 24px' }}>
                        Explore dedicated EDITNSPOT service pages or dive into our software stack and timeline below.
                      </p>
                      <div className="ve-sp-grid-2">
                        {SERVICE_NAV_ITEMS.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            className="ve-glass-card ve-sp-card"
                            style={{ textDecoration: 'none', textAlign: 'left' }}
                          >
                            <span className="ve-sp-step-num">{item.badge}</span>
                            <h3>{item.title} →</h3>
                            <p>{item.shortDesc}</p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </section>
                  <OurServices settings={settings} />
                  {CINEMA_ACTOR_LOGOS.length > 0 && (
                    <section className="ve-section" style={{ paddingTop: '24px', paddingBottom: '24px' }} aria-label="Cinema actors">
                      <div className="ve-container">
                        <p className="ve-eyebrow" style={{ textAlign: 'center', marginBottom: '12px' }}>
                          Cinema Actors
                        </p>
                        <div className="ve-logo-3d-wrap" style={{ margin: 0 }}>
                          <Logo3DCarousel clients={CINEMA_ACTOR_LOGOS} direction="left" itemHeight={46} gap={42} speed={28} />
                        </div>
                      </div>
                    </section>
                  )}
                  <ExperienceTimeline
                    experience={experience}
                    skills={skills}
                    skillCategories={skillCategories}
                    videos={snapshot.videos}
                    phone={settings.phone}
                    onOpenModal={handleOpenModal}
                  />
                  <ClosingCTA settings={settings} socialLinks={socialLinks} />
                </div>
              }
            />

            <Route
              path="/about"
              element={
                <AboutPage
                  settings={settings}
                  numbers={numbers}
                  experience={experience}
                  skills={skills}
                  skillCategories={skillCategories}
                  videos={snapshot.videos}
                  testimonials={testimonials}
                  socialLinks={socialLinks}
                  onOpenModal={handleOpenModal}
                />
              }
            />

            <Route
              path="/testimonials"
              element={
                <div className="ve-route-view">
                  <Breadcrumbs pathname="/testimonials" />
                  <section className="ve-sp-hero" style={{ paddingBottom: '24px' }}>
                    <div className="ve-container">
                      <p className="ve-eyebrow">Verified Client Feedback</p>
                      <h1 className="ve-h1">
                        Client <em>Testimonials</em>
                      </h1>
                      <p className="ve-sub" style={{ margin: '12px auto 0' }}>
                        Watch video stories from cinema stars and brands, plus 4.9★ Google reviews from 49+ clients.
                      </p>
                    </div>
                  </section>
                  <VideoTestimonials
                    testimonials={testimonials}
                    clients={SEED_CLIENTS}
                    videos={snapshot.videos}
                    onOpenModal={handleOpenModal}
                    showRing
                  />
                  <ClosingCTA settings={settings} socialLinks={socialLinks} />
                </div>
              }
            />

            <Route
              path="/clients"
              element={
                <div className="ve-route-view">
                  <Breadcrumbs pathname="/clients" />
                  <section className="ve-section" style={{ paddingTop: '28px', paddingBottom: '20px' }}>
                    <div className="ve-container">
                      <h1 className="ve-h1" style={{ textAlign: 'center', marginBottom: '16px' }}>
                        Clients I&apos;ve <em>Worked With</em>
                      </h1>
                      <InlineClientsRoute onClose={() => navigate('/about')} />
                    </div>
                  </section>
                  <ClientsSection
                    settings={settings}
                    clients={SEED_CLIENTS}
                    industries={SEED_INDUSTRIES}
                    onOpenModal={handleOpenModal}
                  />
                  <ClosingCTA settings={settings} socialLinks={socialLinks} />
                </div>
              }
            />

            <Route path="/blog" element={<BlogPage settings={settings} socialLinks={socialLinks} />} />
            <Route path="/blog/:slug" element={<BlogPostPage settings={settings} socialLinks={socialLinks} />} />

            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />

            <Route path="/contact" element={<ContactPage settings={settings} socialLinks={socialLinks} />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <SiteFooter settings={settings} socialLinks={socialLinks} />

      <BottomNav pathname={pathname} onNavigate={(nextPath) => navigate(nextPath)} settings={settings} />

      {modalState.isOpen && (
        <Suspense fallback={null}>
          <VideoModal
            isOpen={modalState.isOpen}
            items={modalState.items}
            currentIndex={modalState.index}
            whatsapp={settings.whatsapp}
            onClose={handleCloseModal}
            onNavigate={handleNavigateModal}
          />
        </Suspense>
      )}
    </div>
  );
}
