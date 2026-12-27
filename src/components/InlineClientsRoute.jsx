import React, { useEffect, useMemo, useRef, useState } from 'react';
import Reveal from './Reveal';
import useInView from '../hooks/useInView';
import {
  CLIENT_TABS,
  CLIENT_YEARS,
  loadDirectoryClients,
  subscribeDirectoryClients,
  syncDirectoryClientsFromSupabase,
} from '../data/clients';
import './InlineClientsRoute.css';

function getInitialTabFromHash() {
  if (typeof window === 'undefined') return 'medical';
  const h = (window.location.hash || '').replace(/^#\/?/, '').toLowerCase();
  return CLIENT_TABS.some((t) => t.id === h) ? h : 'medical';
}

function getInitials(name) {
  return String(name || 'C')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

function ClientYearNode({ group, index, onSelectClient }) {
  const [dotRef, dotInView] = useInView({ threshold: 0.25, once: true });
  const isRight = index % 2 === 1;

  return (
    <div ref={dotRef} className={`ve-timeline-item ${isRight ? 'is-right' : ''}`}>
      <span
        className={`ve-timeline-dot ${dotInView ? 'is-pulsing' : ''}`}
        aria-hidden="true"
      />
      <Reveal delay={Math.min(index * 100, 300)}>
        <article className="ve-glass-card icr-card">
          <div className="icr-card-head">
            <span className="ve-exp-dates">{group.year}</span>
          </div>

          <div className="icr-chips">
            {group.items.map((client) => (
              <button
                key={client.id}
                type="button"
                className="icr-chip-btn"
                onClick={() => onSelectClient(client)}
              >
                {client.logoUrl ? (
                  <img
                    src={client.logoUrl}
                    alt=""
                    width={18}
                    height={18}
                    loading="lazy"
                    decoding="async"
                    className="icr-chip-logo"
                  />
                ) : (
                  <span className="icr-chip-initial" aria-hidden="true">
                    {getInitials(client.name)}
                  </span>
                )}
                <span className="icr-chip-name">{client.name}</span>
              </button>
            ))}
          </div>
        </article>
      </Reveal>
    </div>
  );
}

export default function InlineClientsRoute({ onClose }) {
  const routeWrapRef = useRef(null);
  const [clients, setClients] = useState(() => loadDirectoryClients());
  const [activeTab, setActiveTab] = useState(getInitialTabFromHash);
  const [selectedClient, setSelectedClient] = useState(null);
  const [lineProgress, setLineProgress] = useState(0);

  useEffect(() => {
    void syncDirectoryClientsFromSupabase();
    return subscribeDirectoryClients(() => setClients(loadDirectoryClients()));
  }, []);

  useEffect(() => {
    const syncHash = () => setActiveTab(getInitialTabFromHash());
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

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
      const el = routeWrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.78;
      const total = rect.height || 1;
      const passed = triggerY - rect.top;
      setLineProgress(Math.max(0.15, Math.min(1, passed / total)));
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
  }, [activeTab]);

  useEffect(() => {
    if (!selectedClient) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedClient(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedClient]);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setSelectedClient(null);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `${window.location.pathname}#${tabId}`);
    }
  };

  const activeCategoryLabel =
    CLIENT_TABS.find((t) => t.id === activeTab)?.label || 'Clients';

  const yearGroups = useMemo(() => {
    const inTab = clients.filter((c) => c.category === activeTab);
    const knownYears = new Set(CLIENT_YEARS);
    const extraYears = Array.from(
      new Set(inTab.map((c) => Number(c.year)).filter((y) => y && !knownYears.has(y)))
    ).sort((a, b) => b - a);

    return [...CLIENT_YEARS, ...extraYears]
      .map((yr) => ({
        year: yr,
        items: inTab.filter((c) => Number(c.year) === yr),
      }))
      .filter((g) => g.items.length > 0);
  }, [clients, activeTab]);

  return (
    <div id="clients-route" className="icr-wrap">
      <div className="icr-header">
        <h3 className="ve-subblock-title" style={{ margin: 0 }}>
          Clients I&apos;ve Worked With
        </h3>
        {typeof onClose === 'function' && (
          <button
            type="button"
            className="ve-chip"
            style={{
              borderColor: 'var(--gold)',
              color: 'var(--gold-hi)',
              cursor: 'pointer',
            }}
            onClick={onClose}
          >
            ← Back
          </button>
        )}
      </div>

      <nav className="icr-tabs" role="tablist" aria-label="Client categories">
        {CLIENT_TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`ve-tab-pill ${isActive ? 'is-active' : ''}`}
              onClick={() => handleSelectTab(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      <Reveal key={activeTab} delay={0}>
        <div
          className="ve-timeline-wrap"
          ref={routeWrapRef}
          role="tabpanel"
          aria-label={`${activeCategoryLabel} clients by year`}
          style={{ margin: '18px 0 12px' }}
        >
          <div className="ve-timeline-track" aria-hidden="true">
            <div
              className="ve-timeline-line"
              style={{ transform: `scaleY(${lineProgress.toFixed(4)})` }}
            />
          </div>

          <div className="ve-timeline-list" style={{ gap: '20px' }}>
            {yearGroups.map((group, idx) => (
              <ClientYearNode
                key={group.year}
                group={group}
                index={idx}
                onSelectClient={setSelectedClient}
              />
            ))}
          </div>
        </div>
      </Reveal>

      {selectedClient && (
        <div
          className="icr-sheet-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedClient(null);
          }}
        >
          <div
            className="icr-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="icr-sheet-title"
          >
            <div className="icr-sheet-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                {selectedClient.logoUrl ? (
                  <img
                    src={selectedClient.logoUrl}
                    alt={`${selectedClient.name} logo`}
                    width={28}
                    height={28}
                    className="icr-chip-logo"
                    style={{ width: 28, height: 28 }}
                  />
                ) : (
                  <span
                    className="icr-chip-initial"
                    style={{ width: 28, height: 28, fontSize: 11 }}
                    aria-hidden="true"
                  >
                    {getInitials(selectedClient.name)}
                  </span>
                )}
                <h4 id="icr-sheet-title" className="icr-sheet-title">
                  {selectedClient.name}
                </h4>
              </div>

              <button
                type="button"
                className="icr-sheet-close"
                aria-label="Close client details"
                onClick={() => setSelectedClient(null)}
              >
                ×
              </button>
            </div>

            <div className="icr-sheet-meta">
              <span className="ve-exp-dates">{activeCategoryLabel}</span>
              <span className="ve-exp-dates">{selectedClient.year}</span>
              {selectedClient.videos ? (
                <span className="ve-exp-dates">{selectedClient.videos} videos</span>
              ) : null}
            </div>

            <p className="icr-sheet-note">
              {selectedClient.note || 'Promotional Reels · Brand Edits'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
