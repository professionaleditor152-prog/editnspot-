import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { prefetchWistiaMedia } from '@cms/wistiaLoader';
import Breadcrumbs from '../components/Breadcrumbs';
import ClosingCTA from '../components/ClosingCTA';
import Reveal from '../components/Reveal';
import { normalizeRouteKey } from '../config/siteConfig';
import { SERVICE_PAGE_DATA } from '../data/siteRoutes';
import { TOOLS_ROW } from '../data/seed';
import { placeholderThumb } from '../lib/youtube';
import './Pages.css';

export default function ServiceDetailPage({
  pathname,
  settings = {},
  works = [],
  videos = [],
  testimonials = [],
  socialLinks = [],
  onOpenModal,
}) {
  const routeKey = normalizeRouteKey(pathname);
  const data = SERVICE_PAGE_DATA[routeKey] || SERVICE_PAGE_DATA['/services/video-editing'];
  const waDigits = String(settings.whatsapp || '919363931694').replace(/[^\d]/g, '');
  const waServiceHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Hi Naveen, I'd like details and a quote for ${data.serviceName} on EDITNSPOT.`
  )}`;

  const videoMap = useMemo(() => new Map(videos.map((v) => [v.id, v])), [videos]);

  const sampleWorks = useMemo(() => {
    const allowed = new Set(data.categoryIds || []);
    const matched = works.filter((w) => allowed.has(w.category_id));
    return (matched.length > 0 ? matched : works).slice(0, 4);
  }, [works, data.categoryIds]);

  const handleOpenSample = (idx) => {
    if (typeof onOpenModal !== 'function') return;
    const modalItems = sampleWorks.map((w) => {
      const vid = w.video_id ? videoMap.get(w.video_id) : null;
      return {
        title: w.title,
        subtitle: w.client_name || data.serviceName,
        videoId: w.video_id || null,
        video: vid || null,
        posterUrl: w.custom_thumbnail_url || vid?.thumbnail_url || placeholderThumb(w.title, 'vertical'),
        url: vid?.local_url || vid?.external_url || w.url || '',
        vertical: w.vertical !== false,
        playerConfig: { ...(vid?.player_config || {}), ...(w.player_config || {}) },
      };
    });
    onOpenModal(modalItems, idx);
  };

  return (
    <div className="ve-route-view">
      <Breadcrumbs pathname={pathname} />

      <section className="ve-sp-hero">
        <div className="ve-container">
          <p className="ve-eyebrow">{data.eyebrow}</p>
          <h1 className="ve-h1">
            {data.heroTitle} <em>{data.heroHighlight}</em>
          </h1>
          <p className="ve-sub" style={{ margin: '14px auto 0' }}>
            {data.heroSub}
          </p>
          <div className="ve-sp-proof">{data.highlightStat}</div>
          <div className="ve-sp-cta-row">
            <a href={waServiceHref} target="_blank" rel="noopener noreferrer" className="ve-sp-btn-primary">
              WhatsApp Quote: {data.serviceName} →
            </a>
            <Link to="/portfolio/" className="ve-sp-btn-ghost">
              Explore Portfolio
            </Link>
            <Link to="/contact/" className="ve-sp-btn-ghost">
              Contact Form
            </Link>
          </div>
        </div>
      </section>

      <section className="ve-section">
        <div className="ve-container" style={{ maxWidth: '880px' }}>
          <Reveal>
            <div className="ve-center-header" style={{ marginBottom: '20px' }}>
              <p className="ve-eyebrow">Service Overview</p>
              <h2 className="ve-section-title">{data.introTitle}</h2>
            </div>
            <p className="ve-sub" style={{ maxWidth: '780px', margin: '0 auto', textAlign: 'center' }}>
              {data.introBody}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="ve-section" style={{ paddingTop: '24px' }}>
        <div className="ve-container">
          <div className="ve-center-header">
            <p className="ve-eyebrow">Deliverables</p>
            <h2 className="ve-section-title">What You Get</h2>
          </div>
          <div className="ve-sp-grid-2">
            {data.deliverables.map((item) => (
              <article key={item.title} className="ve-glass-card ve-sp-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {sampleWorks.length > 0 && (
        <section className="ve-section" style={{ paddingTop: '24px' }}>
          <div className="ve-container">
            <div className="ve-center-header">
              <p className="ve-eyebrow">Real Samples</p>
              <h2 className="ve-section-title">Featured Portfolio Examples</h2>
            </div>
            <div className="ve-portfolio-grid">
              {sampleWorks.map((work, idx) => {
                const vid = work.video_id ? videoMap.get(work.video_id) : null;
                const thumb = work.custom_thumbnail_url || vid?.thumbnail_url || placeholderThumb(work.title, 'vertical');
                return (
                  <button
                    key={work.id || idx}
                    type="button"
                    className="ve-video-card ve-video-card--vertical"
                    onPointerEnter={() => prefetchWistiaMedia(vid?.wistia_hashed_id)}
                    onTouchStart={() => prefetchWistiaMedia(vid?.wistia_hashed_id)}
                    onFocus={() => prefetchWistiaMedia(vid?.wistia_hashed_id)}
                    onClick={() => handleOpenSample(idx)}
                    aria-label={`Play ${work.title}`}
                  >
                    <div className="ve-video-thumb-wrap">
                      <img src={thumb} alt={work.title} loading="lazy" decoding="async" className="ve-video-thumb" />
                      <div className="ve-video-scrim" aria-hidden="true" />
                      <div className="ve-video-play" aria-hidden="true">
                        <span className="ve-reel-play-circle">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="7,4 20,12 7,20" />
                          </svg>
                        </span>
                      </div>
                      <div className="ve-video-caption">
                        <h3 className="ve-video-title">{work.title}</h3>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="ve-section" style={{ paddingTop: '24px' }}>
        <div className="ve-container">
          <div className="ve-center-header">
            <p className="ve-eyebrow">How We Work</p>
            <h2 className="ve-section-title">Project Workflow</h2>
          </div>
          <div className="ve-sp-grid-4">
            {data.workflow.map((w) => (
              <article key={w.step} className="ve-glass-card ve-sp-card">
                <span className="ve-sp-step-num">STEP {w.step}</span>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ve-section" style={{ paddingTop: '24px' }}>
        <div className="ve-container">
          <div className="ve-center-header">
            <p className="ve-eyebrow">Why EDITNSPOT</p>
            <h2 className="ve-section-title">Benefits &amp; Craft</h2>
          </div>
          <ul className="ve-sp-benefits">
            {data.benefits.map((b) => (
              <li key={b}>
                <span className="ve-sp-check" aria-hidden="true">✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', marginTop: '24px' }}>
            {TOOLS_ROW.map((t) => (
              <span key={t.id} className="ve-chip">
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="ve-section" style={{ paddingTop: '24px' }}>
          <div className="ve-container">
            <div className="ve-center-header">
              <p className="ve-eyebrow">Verified Client Words</p>
              <h2 className="ve-section-title">Client Testimonials</h2>
            </div>
            <div className="ve-test-grid">
              {testimonials.slice(0, 3).map((t) => (
                <article key={t.id} className="ve-glass-card ve-test-text-card">
                  <div className="ve-stars" aria-label="5 stars">★★★★★</div>
                  <p className="ve-test-quote">“{t.quote}”</p>
                  <div>
                    <div className="ve-test-author">{t.client_name}</div>
                    <div className="ve-test-role">{t.brand || t.client_role}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="ve-section" style={{ paddingTop: '24px' }}>
        <div className="ve-container">
          <div className="ve-center-header">
            <p className="ve-eyebrow">Answers</p>
            <h2 className="ve-section-title">Frequently Asked Questions</h2>
          </div>
          <div className="ve-sp-faq-list">
            {data.faqs.map((faq) => (
              <details key={faq.question} className="ve-glass-card ve-sp-faq">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>

          <div className="ve-sp-cta-row" style={{ marginTop: '28px' }}>
            {(data.relatedLinks || []).map((rel) => (
              <Link key={rel.path} to={rel.path} className="ve-sp-btn-ghost">
                {rel.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
