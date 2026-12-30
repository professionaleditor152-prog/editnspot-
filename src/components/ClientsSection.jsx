import React, { useMemo, useState } from 'react';
import Reveal from './Reveal';
import SpecularButton from './SpecularButton';
import Logo3DCarousel from './Logo3DCarousel';
import { CINEMA_ACTOR_LOGOS } from '../data/seed';

function getInitials(name) {
  return String(name || 'C')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

export default function ClientsSection({ settings, clients, industries, onOpenModal }) {
  const filterNames = useMemo(() => {
    const names = industries.map((i) => i.name).filter(Boolean);
    return [...names, 'All'];
  }, [industries]);

  const [selectedIndustry, setSelectedIndustry] = useState(() =>
    industries.some((i) => i.name === 'Medical') ? 'Medical' : 'All'
  );

  const filteredClients = useMemo(() => {
    const active = filterNames.includes(selectedIndustry) ? selectedIndustry : 'All';
    if (active === 'All') return clients;
    return clients.filter((c) => c.industry === active);
  }, [clients, filterNames, selectedIndustry]);

  const openClientSamples = (client) => {
    const urls = Array.isArray(client.sampleVideoUrls)
      ? client.sampleVideoUrls.filter(Boolean)
      : [];
    if (!urls.length) return;
    const modalItems = urls.map((url, idx) => ({
      title: `${client.name} — Sample ${idx + 1}`,
      subtitle: client.deliverable || client.industry,
      url,
      vertical: true,
    }));
    onOpenModal(modalItems, 0);
  };

  return (
    <section id="clients" className="ve-section">
      <div className="ve-container">
        <div className="ve-center-header">
          <Reveal delay={0}>
            <p className="ve-eyebrow">Clients</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="ve-section-title">Brands and people who trusted the vision</h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="ve-sub">
              {settings.clientsSub || '49+ clients across India, Singapore and Malaysia'}
            </p>
          </Reveal>
        </div>

        {clients.length > 0 && (
          <Reveal delay={200}>
            <div className="ve-logo-3d-wrap">
              <Logo3DCarousel clients={clients} />
            </div>
          </Reveal>
        )}

        {CINEMA_ACTOR_LOGOS.length > 0 && (
          <Reveal delay={220}>
            <div className="ve-logo-3d-wrap" aria-label="Cinema actors">
              <p className="ve-eyebrow" style={{ textAlign: 'center', marginBottom: '12px' }}>
                Cinema Actors
              </p>
              <Logo3DCarousel
                clients={CINEMA_ACTOR_LOGOS}
                direction="left"
                itemHeight={46}
                gap={42}
                speed={28}
              />
            </div>
          </Reveal>
        )}

        <Reveal delay={240}>
          <div className="ve-filter-row" role="group" aria-label="Filter clients by industry">
            {filterNames.map((name) => {
              const active = selectedIndustry === name;
              return (
                <button
                  key={name}
                  type="button"
                  className={`ve-tab-pill ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedIndustry(name)}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="ve-clients-grid">
          {filteredClients.map((client, idx) => {
            const samples = Array.isArray(client.sampleVideoUrls)
              ? client.sampleVideoUrls.filter(Boolean)
              : [];
            return (
              <Reveal key={client.id || idx} delay={Math.min(idx * 80, 360)}>
                <article className="ve-glass-card ve-client-card">
                  <div>
                    <div className="ve-client-top">
                      {client.logoUrl ? (
                        <img
                          src={client.logoUrl}
                          alt={`${client.name} logo`}
                          width={44}
                          height={44}
                          decoding="async"
                          className="ve-client-avatar"
                          loading="lazy"
                        />
                      ) : (
                        <span className="ve-client-initial" aria-hidden="true">
                          {getInitials(client.name)}
                        </span>
                      )}
                      <h3 className="ve-client-name">{client.name}</h3>
                    </div>

                    <div className="ve-client-meta">
                      {client.industry && <span className="ve-client-tag">{client.industry}</span>}
                      <span>
                        {client.flag ? `${client.flag} ` : ''}
                        {client.country}
                      </span>
                    </div>

                    {client.deliverable && (
                      <p className="ve-client-deliverable" style={{ marginTop: 10 }}>
                        {client.deliverable}
                      </p>
                    )}
                  </div>

                  {samples.length > 0 && (
                    <div>
                      <SpecularButton
                        size="sm"
                        radius={999}
                        lineColor="#ffe08a"
                        baseColor="#6b5a1e"
                        tint="#c9a227"
                        tintOpacity={0.12}
                        onClick={() => openClientSamples(client)}
                      >
                        Watch samples ({samples.length})
                      </SpecularButton>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
