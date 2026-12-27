import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import Reveal from './Reveal';
import IdCard from './IdCard';
import useInView from '../hooks/useInView';
import { TOOLS_ROW, WHAT_I_DO_CHIPS } from '../data/seed';

const InlineClientsRoute = lazy(() => import('./InlineClientsRoute'));
const CLIENT_TAB_HASHES = new Set(['medical', 'creators', 'events', 'promotions', 'agencies']);

function ToolSvg({ id }) {
  switch (id) {
    case 'davinci':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="7.5" cy="15.5" r="3.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="16.5" cy="15.5" r="3.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case 'premiere':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 15V9h2.6a2 2 0 0 1 0 4H8m6.5 2v-4m0 1a1.5 1.5 0 0 1 2.2-1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'after-effects':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M7.5 15L9.8 9l2.3 6M8.2 13.3h3.2M14 13.2h3.3c0-1.5-.8-2.4-1.8-2.4-1.1 0-1.8.9-1.8 2.2 0 1.4.8 2.2 2 2.2.7 0 1.2-.2 1.5-.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'capcut':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 7l14 10M19 7L5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'photoshop':
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 15V9h2.6a2 2 0 0 1 0 4H8m6.2 1.6c.4.3 1 .5 1.6.5.9 0 1.4-.4 1.4-1 0-.6-.5-.9-1.4-1.1-.9-.2-1.4-.6-1.4-1.2 0-.7.6-1.2 1.5-1.2.6 0 1.1.2 1.4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

function TimelineItem({ item, index, showClients, onToggleClients }) {
  const [dotRef, dotInView] = useInView({ threshold: 0.35, once: true });
  const isRight = index % 2 === 1;

  return (
    <div ref={dotRef} className={`ve-timeline-item ${isRight ? 'is-right' : ''}`}>
      <span className={`ve-timeline-dot ${dotInView ? 'is-pulsing' : ''}`} aria-hidden="true" />
      <Reveal delay={Math.min(index * 120, 360)}>
        <article className="ve-glass-card ve-exp-card">
          <div className="ve-exp-head">
            <div>
              <h3 className="ve-exp-role">{item.role}</h3>
              {item.company && <p className="ve-exp-company">{item.company}</p>}
            </div>
            {item.dates && <span className="ve-exp-dates">{item.dates}</span>}
          </div>

          {Array.isArray(item.bullets) && item.bullets.length > 0 && (
            <ul className="ve-exp-bullets">
              {item.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}

          {Array.isArray(item.tools) && item.tools.length > 0 && (
            <div className="ve-chip-row">
              {item.tools.map((t, i) => (
                <span key={i} className="ve-chip">
                  {t}
                </span>
              ))}
              {item.role === 'Professional Video Editor' && (
                <>
                  <span
                    className="ve-chip"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      borderColor: 'rgba(232, 197, 71, 0.42)',
                      background: 'rgba(232, 197, 71, 0.08)',
                    }}
                  >
                    <img
                      src="/singapore-experience.png"
                      alt=""
                      width={16}
                      height={16}
                      loading="lazy"
                      decoding="async"
                      style={{ borderRadius: '50%' }}
                    />
                    <span>Singapore Work Experience</span>
                  </span>
                  <button
                    type="button"
                    className="ve-chip"
                    aria-expanded={showClients}
                    style={{
                      borderColor: 'var(--gold)',
                      color: 'var(--gold-hi)',
                      background: 'rgba(201, 162, 39, 0.14)',
                      cursor: 'pointer',
                    }}
                    onClick={onToggleClients}
                  >
                    {showClients ? 'Hide Clients ↑' : 'View Clients →'}
                  </button>
                </>
              )}
            </div>
          )}
        </article>
      </Reveal>
    </div>
  );
}

export default function ExperienceTimeline({
  experience = [],
  skills = [],
  skillCategories = [],
  videos = [],
  phone,
  onOpenModal,
}) {
  const wrapRef = useRef(null);
  const [lineProgress, setLineProgress] = useState(0);
  const [skillsRef, skillsInView] = useInView({ threshold: 0.15, once: true });
  const [activeCatId, setActiveCatId] = useState('all');
  const [showClients, setShowClients] = useState(() => {
    if (typeof window === 'undefined') return false;
    const h = (window.location.hash || '').replace(/^#\/?/, '').toLowerCase();
    return CLIENT_TAB_HASHES.has(h);
  });

  const handleToggleClients = () => {
    setShowClients((prev) => {
      const next = !prev;
      if (next && typeof window !== 'undefined') {
        window.setTimeout(() => {
          document.getElementById('clients-route')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
      return next;
    });
  };

  const videoMap = useMemo(() => new Map(videos.map((v) => [v.id, v])), [videos]);

  const visibleSkills = useMemo(() => {
    if (activeCatId === 'all') return skills;
    return skills.filter((s) => s.category_id === activeCatId);
  }, [skills, activeCatId]);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setLineProgress(1);
      return undefined;
    }

    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.72;
      const total = rect.height || 1;
      const passed = triggerY - rect.top;
      const next = Math.max(0, Math.min(1, passed / total));
      setLineProgress(next);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [experience.length]);

  return (
    <section id="experience" className="ve-section">
      <div className="ve-container">
        <div className="ve-center-header">
          <Reveal delay={0}>
            <p className="ve-eyebrow">Experience</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="ve-section-title">Where I've worked and what I've delivered</h2>
          </Reveal>
        </div>

        <div className="ve-timeline-wrap" ref={wrapRef}>
          <div className="ve-timeline-track" aria-hidden="true">
            <div
              className="ve-timeline-line"
              style={{ transform: `scaleY(${lineProgress.toFixed(4)})` }}
            />
          </div>

          <div className="ve-timeline-list">
            {experience.map((item, idx) => (
              <TimelineItem
                key={item.id || idx}
                item={item}
                index={idx}
                showClients={showClients}
                onToggleClients={handleToggleClients}
              />
            ))}
          </div>
        </div>

        {showClients && (
          <Suspense fallback={null}>
            <InlineClientsRoute onClose={() => setShowClients(false)} />
          </Suspense>
        )}

        <Reveal delay={120}>
          <div className="ve-exp-subblock">
            <h3 className="ve-subblock-title">What I do</h3>
            <div className="ve-do-chips">
              {WHAT_I_DO_CHIPS.map((chip) => (
                <span key={chip} className="ve-do-chip">
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="ve-exp-subblock">
            <h3 className="ve-subblock-title">Tools</h3>
            <div className="ve-tools-grid">
              {TOOLS_ROW.map((tool) => (
                <div key={tool.id} className="ve-glass-card ve-tool-tile">
                  <span className="ve-tool-icon">
                    <ToolSvg id={tool.id} />
                  </span>
                  <span className="ve-tool-name">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="ve-exp-subblock" ref={skillsRef}>
          <Reveal delay={120}>
            <h3 className="ve-subblock-title">Core Craft</h3>
          </Reveal>

          {skillCategories.length > 0 && (
            <div className="ve-portfolio-tabs" style={{ marginBottom: '20px' }} role="tablist" aria-label="Skill categories">
              <button
                type="button"
                role="tab"
                aria-selected={activeCatId === 'all'}
                className={`ve-tab-pill ${activeCatId === 'all' ? 'is-active' : ''}`}
                onClick={() => setActiveCatId('all')}
              >
                All Skills
              </button>
              {skillCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCatId === cat.id}
                  className={`ve-tab-pill ${activeCatId === cat.id ? 'is-active' : ''}`}
                  onClick={() => setActiveCatId(cat.id)}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          <div className="ve-skills-showcase">
            <IdCard phone={phone} />
            <div className="ve-skills-grid">
              {visibleSkills.map((skill, idx) => {
                const parsedPct = parseInt(String(skill.level ?? skill.value ?? '90'), 10);
                const pct = Number.isFinite(parsedPct) ? Math.max(10, Math.min(100, parsedPct)) : 90;
                const linkedVid = skill.video_id ? videoMap.get(skill.video_id) : null;
                return (
                  <div key={skill.id || idx} className="ve-skill-row">
                    <div className="ve-skill-top">
                      <span>{skill.icon ? `${skill.icon} ` : ''}{skill.name}</span>
                      <span className="ve-skill-pct">{skill.level || `${pct}%`}</span>
                    </div>
                    {skill.description && (
                      <p style={{ margin: '2px 0 6px', fontSize: '12px', color: 'var(--muted)' }}>
                        {skill.description}
                      </p>
                    )}
                    <div
                      className="ve-skill-track"
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="ve-skill-fill"
                        style={{
                          width: skillsInView ? `${pct}%` : '0%',
                          transitionDelay: `${idx * 80}ms`,
                        }}
                      />
                    </div>
                    {linkedVid && onOpenModal && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenModal(
                            [
                              {
                                title: skill.name,
                                subtitle: linkedVid.title,
                                videoId: linkedVid.id,
                                video: linkedVid,
                                vertical: linkedVid.player_config?.aspectRatio === '9:16',
                              },
                            ],
                            0
                          )
                        }
                        style={{
                          marginTop: '6px',
                          background: 'transparent',
                          border: 0,
                          padding: 0,
                          color: 'var(--accent)',
                          fontSize: '12px',
                          cursor: 'pointer',
                        }}
                      >
                        ▶ Watch Sample Reel
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
