import React, { useEffect, useMemo, useRef } from 'react';
import './ReviewsWall.css';

const SPEEDS = [24, -19, 29];
const INITIAL_OFFSETS = [0, 0.38, 0.71];

function pickLaneConfig(wallWidth) {
  if (wallWidth >= 720) return { count: 3, rows: false };
  if (wallWidth >= 480) return { count: 2, rows: false };
  return { count: 2, rows: true };
}

function mountSableWall(root) {
  if (!root) return () => {};
  const wall = root.querySelector('.sw__wall');
  const list = root.querySelector('.sw__list');
  if (!wall || !list) return () => {};

  const originalItems = Array.from(list.children);
  const pauseBtn = root.querySelector('.sw__pause');
  const expandBtn = root.querySelector('.sw__more-btn');
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const autoplayDisabled = root.getAttribute('data-autoplay') === 'false';

  let paused = autoplayDisabled;
  let hovered = false;
  let focused = false;
  let inView = false;
  let currentFactor = paused ? 0 : 1;
  let rafId = 0;
  let lastTs = 0;

  let laneCount = 0;
  let isRows = false;
  let lanes = [];

  const updatePauseUi = () => {
    if (!pauseBtn) return;
    pauseBtn.setAttribute('aria-pressed', String(paused));
    pauseBtn.setAttribute(
      'aria-label',
      paused ? 'Play scrolling reviews' : 'Pause scrolling reviews'
    );
    pauseBtn.innerHTML = paused
      ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20"/></svg>'
      : '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="5" height="16"/><rect x="14" y="4" width="5" height="16"/></svg>';
  };

  const restoreList = () => {
    wall.classList.remove('is-mounted', 'is-rows', 'is-expanded');
    wall.querySelectorAll('.sw__lane').forEach((el) => el.remove());
    originalItems.forEach((li) => list.appendChild(li));
    list.style.display = '';
    lanes = [];
  };

  const measurePeriods = () => {
    lanes.forEach((lane, idx) => {
      const period = lane.rows ? lane.primarySet.offsetWidth : lane.primarySet.offsetHeight;
      lane.period = Math.max(1, period);
      if (lane.offset === null) {
        lane.offset = -(INITIAL_OFFSETS[idx % INITIAL_OFFSETS.length] * lane.period);
      } else {
        lane.offset = ((lane.offset % lane.period) - lane.period) % lane.period;
      }
      const tr = lane.rows
        ? `translate3d(${lane.offset}px, 0, 0)`
        : `translate3d(0, ${lane.offset}px, 0)`;
      lane.track.style.transform = tr;
    });
  };

  const buildLanes = () => {
    const cfg = pickLaneConfig(wall.clientWidth || 720);
    if (cfg.count === laneCount && cfg.rows === isRows && lanes.length > 0) {
      measurePeriods();
      return;
    }

    restoreList();
    laneCount = cfg.count;
    isRows = cfg.rows;
    wall.classList.add('is-mounted');
    if (isRows) wall.classList.add('is-rows');
    list.style.display = 'none';

    const buckets = Array.from({ length: laneCount }, () => []);
    originalItems.forEach((li, idx) => {
      buckets[idx % laneCount].push(li);
    });

    lanes = buckets.map((items, idx) => {
      const laneEl = document.createElement('div');
      laneEl.className = 'sw__lane';
      const track = document.createElement('div');
      track.className = 'sw__track';

      const primarySet = document.createElement('div');
      primarySet.className = 'sw__set';
      items.forEach((li) => primarySet.appendChild(li));
      track.appendChild(primarySet);

      if (!reducedMotion) {
        const cloneSet = primarySet.cloneNode(true);
        cloneSet.setAttribute('aria-hidden', 'true');
        cloneSet.setAttribute('inert', '');
        cloneSet.querySelectorAll('a, button, [tabindex]').forEach((el) => {
          el.setAttribute('tabindex', '-1');
        });
        track.appendChild(cloneSet);
      }

      laneEl.appendChild(track);
      wall.appendChild(laneEl);

      const baseSpeed = SPEEDS[idx % SPEEDS.length];
      return {
        laneEl,
        track,
        primarySet,
        rows: isRows,
        speed: isRows ? baseSpeed * 1.25 : baseSpeed,
        period: 1,
        offset: null,
        targetOffset: null,
      };
    });

    measurePeriods();
  };

  const tick = (ts) => {
    rafId = 0;
    if (reducedMotion || document.hidden || !inView) return;

    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
    lastTs = ts;

    const targetFactor = paused || hovered || focused || !inView ? 0 : 1;
    currentFactor += (targetFactor - currentFactor) * (1 - Math.exp(-5 * dt));

    let activeGlide = false;
    lanes.forEach((lane) => {
      if (lane.targetOffset !== null) {
        const diff = lane.targetOffset - lane.offset;
        if (Math.abs(diff) < 0.5) {
          lane.offset = ((lane.targetOffset % lane.period) - lane.period) % lane.period;
          lane.targetOffset = null;
        } else {
          lane.offset += diff * (1 - Math.exp(-8 * dt));
          activeGlide = true;
        }
      } else {
        const step = -lane.speed * currentFactor * dt;
        lane.offset += step;
        if (lane.offset <= -lane.period) lane.offset += lane.period;
        if (lane.offset > 0) lane.offset -= lane.period;
      }

      lane.track.style.transform = lane.rows
        ? `translate3d(${lane.offset}px, 0, 0)`
        : `translate3d(0, ${lane.offset}px, 0)`;
    });

    if (currentFactor > 0.003 || targetFactor > 0 || activeGlide) {
      rafId = requestAnimationFrame(tick);
    }
  };

  const ensureLoop = () => {
    if (reducedMotion || document.hidden || !inView) return;
    if (!rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(tick);
    }
  };

  const onEnter = () => { hovered = true; };
  const onLeave = () => { hovered = false; ensureLoop(); };
  const onFocusIn = (e) => {
    focused = true;
    const card = e.target?.closest?.('.sw__card');
    if (!card || reducedMotion) return;
    const lane = lanes.find((l) => l.laneEl.contains(card));
    if (!lane) return;
    const laneBox = lane.laneEl.getBoundingClientRect();
    const cardBox = card.getBoundingClientRect();
    const delta = lane.rows
      ? (laneBox.left + laneBox.width / 2) - (cardBox.left + cardBox.width / 2)
      : (laneBox.top + laneBox.height / 2) - (cardBox.top + cardBox.height / 2);
    lane.targetOffset = lane.offset + delta;
    ensureLoop();
  };
  const onFocusOut = () => {
    window.setTimeout(() => {
      if (!wall.contains(document.activeElement)) {
        focused = false;
        ensureLoop();
      }
    }, 0);
  };
  const onPauseClick = () => {
    paused = !paused;
    updatePauseUi();
    ensureLoop();
  };
  const onExpandClick = () => {
    if (!expandBtn) return;
    const expanded = wall.classList.toggle('is-expanded');
    expandBtn.setAttribute('aria-expanded', String(expanded));
    expandBtn.textContent = expanded ? 'Show fewer reviews' : `Show all ${originalItems.length} reviews`;
  };
  const onVisChange = () => {
    if (!document.hidden) ensureLoop();
  };

  wall.addEventListener('pointerenter', onEnter);
  wall.addEventListener('pointerleave', onLeave);
  wall.addEventListener('focusin', onFocusIn);
  wall.addEventListener('focusout', onFocusOut);
  pauseBtn?.addEventListener('click', onPauseClick);
  expandBtn?.addEventListener('click', onExpandClick);
  document.addEventListener('visibilitychange', onVisChange);

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((e) => e.isIntersecting);
      inView = visible;
      if (visible) {
        root.classList.add('is-in');
        ensureLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.1 }
  );
  io.observe(root);

  const ro = new ResizeObserver(() => buildLanes());
  ro.observe(wall);

  buildLanes();
  updatePauseUi();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    io.disconnect();
    ro.disconnect();
    wall.removeEventListener('pointerenter', onEnter);
    wall.removeEventListener('pointerleave', onLeave);
    wall.removeEventListener('focusin', onFocusIn);
    wall.removeEventListener('focusout', onFocusOut);
    pauseBtn?.removeEventListener('click', onPauseClick);
    expandBtn?.removeEventListener('click', onExpandClick);
    document.removeEventListener('visibilitychange', onVisChange);
    restoreList();
  };
}

if (typeof window !== 'undefined') {
  window.SableWall = { mount: mountSableWall };
}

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

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;
    return mountSableWall(el);
  }, [reviewCards.length]);

  return (
    <section
      ref={rootRef}
      className="sw"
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
          <button
            type="button"
            className="sw__pause"
            aria-pressed="false"
            aria-label="Pause scrolling reviews"
          />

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

      {typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches && (
          <button
            type="button"
            className="sw__more-btn"
            aria-expanded="false"
          >
            Show all {reviewCards.length} reviews
          </button>
        )}
    </section>
  );
}
