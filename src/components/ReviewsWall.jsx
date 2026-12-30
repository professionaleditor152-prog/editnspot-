import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './ReviewsWall.css';

function getInitials(name = 'CL') {
  return String(name)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('') || 'CL';
}

const REVIEW_LOGO_MAP = [
  { match: /madrasapattinam/i, logoUrl: '/brands/brand-madrasapattinam-bakery.png' },
  { match: /sabari/i, logoUrl: '/brands/clinic-4.png' },
  { match: /surya/i, logoUrl: '/brands/clinic-1-suriya.png' },
  { match: /pluro/i, logoUrl: '/brands/clinic-5.png' },
  { match: /fasa/i, logoUrl: '/brands/brand-fasa.png' },
  { match: /chord/i, logoUrl: '/brands/brand-chord.png' },
  { match: /physio/i, logoUrl: '/brands/clinic-2-physio.png' },
  { match: /erode/i, logoUrl: '/brands/brand-erode-photography.png' },
  { match: /milan/i, logoUrl: '/brands/brand-milan-pink.png' },
  { match: /janani/i, logoUrl: '/actors/actor-4.webp' },
  { match: /sr home/i, logoUrl: '/brands/brand-sr-home.png' },
];

function resolveReviewLogo(name, explicitUrl) {
  if (explicitUrl) return explicitUrl;
  const hit = REVIEW_LOGO_MAP.find((entry) => entry.match.test(String(name || '')));
  return hit ? hit.logoUrl : '';
}

const DEFAULT_REVIEWS = [
  {
    id: 'g-1',
    name: 'Super Traffic',
    role: 'Agency Partner · India',
    hue: 44,
    rating: 5,
    quote: 'Naveen enoda videos-ai pudhusa oru level ku kondu poittaaru. Editing quality super, viewers response romba nalla iruku!',
    badge: 'Verified client',
  },
  {
    id: 'g-2',
    name: 'Dr. Sabari',
    role: 'Signature Clinic · Gynaecologist',
    hue: 268,
    rating: 5,
    quote: 'Every patient-education reel hits the exact tone we wanted — clear, warm, and crisp pacing in the first three seconds.',
    badge: 'Verified client',
  },
  {
    id: 'g-3',
    name: 'Surya & Pluro Hospitals',
    role: 'Medical Marketing',
    hue: 162,
    metric: { value: '16/mo', label: 'Consistent clinic reels delivered on schedule' },
    quote: 'Never dropped colour or dialogue clarity even on tight monthly turnarounds.',
    badge: 'Verified client',
  },
  {
    id: 'g-4',
    name: 'Fasa Products',
    role: 'Consumer Brand · Sri Lanka',
    hue: 24,
    rating: 5,
    quote: 'Our 10 monthly product reels look sharper and hold attention far better than any agency edit we tried before.',
    badge: 'Verified client',
  },
  {
    id: 'g-5',
    name: 'Chord Music Academy',
    role: 'Director · Music & Education',
    hue: 205,
    rating: 5,
    quote: 'The documentary-style 4K edit captured the soul of our recital and drove record inquiries the week it launched.',
    badge: 'Verified client',
  },
  {
    id: 'g-6',
    name: 'Creator Retainer Desk',
    role: 'Client Collaboration Thread',
    hue: 315,
    chat: {
      client: 'Raw footage sent at 11 AM — need a 3-sec hook for tomorrow.',
      reply: 'Cut, graded in DaVinci Resolve, captions synced & exported ready.',
      outcome: 'Delivered same day · 200%+ reach growth',
    },
    badge: 'Verified client',
  },
  {
    id: 'g-7',
    name: '@Physio Centre',
    role: 'Physiotherapy & Rehab Clinic',
    hue: 140,
    rating: 5,
    quote: 'Patient trust grew visibly within the first batch of explainer reels. Clean medical callouts without clutter.',
    badge: 'Verified client',
  },
  {
    id: 'g-8',
    name: 'Erode Photography',
    role: 'Events & Studio Showcase',
    hue: 36,
    metric: { value: '1M+', label: 'Organic views across campaign reels' },
    quote: 'Beat-matched speed ramps that turn raw event clips into flagship showpieces.',
    badge: 'Verified client',
  },
  {
    id: 'g-9',
    name: 'Milan Gifts & Phoenix Learning',
    role: 'Brand & Education Campaigns',
    hue: 288,
    rating: 5,
    quote: 'Zero handholding needed. Send the brief on WhatsApp and get export-ready reels calibrated for retention.',
    badge: 'Verified client',
  },
];

const DIST_ROWS = [
  { label: '5★', pct: 0.94, text: '94%' },
  { label: '4★', pct: 0.06, text: '6%' },
  { label: '3★', pct: 0.0, text: '0%' },
  { label: '2★', pct: 0.0, text: '0%' },
  { label: '1★', pct: 0.0, text: '0%' },
];

export default function ReviewsWall({
  testimonials = [],
  googleProfileUrl = 'https://share.google/YNG4pcm69FZM3vQJT',
}) {
  const rootRef = useRef(null);
  const scrollerRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const reviewCards = useMemo(() => {
    const merged = DEFAULT_REVIEWS.map((m) => ({
      ...m,
      logoUrl: resolveReviewLogo(m.name, m.logoUrl),
    }));
    testimonials.forEach((t, idx) => {
      const name = t.client_name || t.clientName;
      if (!name) return;
      const existing = merged.find((m) => m.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        if (t.quote) existing.quote = t.quote;
        if (t.rating) existing.rating = t.rating;
        if (!existing.logoUrl) existing.logoUrl = resolveReviewLogo(name, t.logo_url);
      } else {
        merged.push({
          id: t.id || `cms-${idx}`,
          name,
          role: t.brand || t.client_role || 'Verified Client',
          hue: (idx * 67 + 40) % 360,
          rating: t.rating || 5,
          quote: t.quote || 'Fast turnaround, crisp pacing, and high client retention.',
          badge: 'Verified client',
          logoUrl: resolveReviewLogo(name, t.logo_url),
        });
      }
    });
    return merged;
  }, [testimonials]);

  const syncScrollButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    syncScrollButtons();
    const el = scrollerRef.current;
    if (!el) return undefined;
    window.addEventListener('resize', syncScrollButtons);
    return () => window.removeEventListener('resize', syncScrollButtons);
  }, [reviewCards.length, syncScrollButtons]);

  const handleStep = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const distance = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: dir * distance,
      behavior: reduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      ref={rootRef}
      className={`sw ${inView ? 'is-in' : ''}`}
      data-sable-wall
      data-theme="dark"
      aria-labelledby="sw-heading"
    >
      <div className="sw__inner">
        <div className="sw__intro">
          <div>
            <h2 id="sw-heading" className="sw__title">
              Client feedback from Google &amp; studio retainers
            </h2>
            <p className="sw__lede" style={{ marginTop: '8px' }}>
              Trusted by 49+ clinics, creators, and agencies for retention-first editing.
            </p>
          </div>

          <div className="sw__intro-grid">
            <div className="sw__rating">
              <div className="sw__rating-top">
                <span className="sw__score">4.9</span>
                <div className="sw__rating-meta">
                  <span className="sw__stars" style={{ '--r': 4.9 }} role="img" aria-label="4.9 out of 5 stars" />
                  <span className="sw__rating-count">49+ clients · Google Profile</span>
                  <a
                    href={googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sw__google-link"
                  >
                    View Google Business Profile ↗
                  </a>
                </div>
              </div>

              <ul className="sw__dist" aria-label="Rating breakdown">
                {DIST_ROWS.map((row, idx) => (
                  <li key={row.label} className="sw__dist-row">
                    <span>{row.label}</span>
                    <div className="sw__dist-bar">
                      <div
                        className="sw__dist-fill"
                        style={{ '--p': row.pct, '--i': idx }}
                      />
                    </div>
                    <span>{row.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sw__featured">
              <span className="sw__featured-mark" aria-hidden="true">“</span>
              <blockquote className="sw__featured-quote">
                Delivering 16 reels a month on schedule without dropping colour or sound quality transformed our local reach.
              </blockquote>
              <div className="sw__featured-stats">
                <div className="sw__featured-stat">
                  <b>2,700+</b>
                  <span>Videos delivered</span>
                </div>
                <div className="sw__featured-stat">
                  <b>98%</b>
                  <span>Client satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="sw__wall">
          <div className="sw__nav-bar">
            <span className="sw__nav-hint">Swipe or use arrows to browse reviews</span>
            <div className="sw__nav-btns">
              <button
                type="button"
                className="sw__nav-btn"
                onClick={() => handleStep(-1)}
                disabled={!canScrollLeft}
                aria-label="Scroll reviews left"
              >
                ←
              </button>
              <button
                type="button"
                className="sw__nav-btn"
                onClick={() => handleStep(1)}
                disabled={!canScrollRight}
                aria-label="Scroll reviews right"
              >
                →
              </button>
            </div>
          </div>

          <div
            ref={scrollerRef}
            className="sw__scroller"
            onScroll={syncScrollButtons}
            role="region"
            aria-label="Client reviews list"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                handleStep(-1);
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                handleStep(1);
              }
            }}
          >
            <ul className="sw__list">
              {reviewCards.map((item) => (
                <li key={item.id}>
                  <figure className={`sw__card ${item.chat ? 'sw__card--sunk' : ''}`}>
                    {item.rating && (
                      <span
                        className="sw__stars"
                        style={{ '--r': item.rating }}
                        role="img"
                        aria-label={`${item.rating} out of 5 stars`}
                      />
                    )}

                    {item.metric && (
                      <p className="sw__metric">
                        <b>{item.metric.value}</b>
                        <span>{item.metric.label}</span>
                      </p>
                    )}

                    {item.chat && (
                      <div className="sw__chat">
                        <div className="sw__msg">{item.chat.client}</div>
                        <div className="sw__msg sw__msg--ai">{item.chat.reply}</div>
                        <p className="sw__outcome">{item.chat.outcome}</p>
                      </div>
                    )}

                    {item.quote && <blockquote className="sw__quote">{item.quote}</blockquote>}

                    <figcaption className="sw__by">
                      <span
                        className="sw__avatar"
                        style={{ '--h': item.hue }}
                        aria-hidden="true"
                      >
                        {item.logoUrl ? (
                          <img src={item.logoUrl} alt="" loading="lazy" decoding="async" />
                        ) : (
                          getInitials(item.name)
                        )}
                      </span>
                      <div className="sw__meta">
                        <strong>{item.name}</strong>
                        <span>{item.role}</span>
                        {item.badge && <span className="sw__verified">✓ {item.badge}</span>}
                      </div>
                    </figcaption>

                    <a
                      href={googleProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sw__story"
                    >
                      Read on Google Profile →
                    </a>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
