import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import BrandWordmark from './BrandWordmark';
import './OurServices.css';

const SERVICES = [
  {
    id: 'social-media-marketing',
    title: 'Social Media Marketing',
    path: '/services/social-media-marketing/',
    offset: '-42px',
  },
  {
    id: 'content-writing',
    title: 'Content Writing',
    path: '/services/content-writing/',
    offset: '34px',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    path: '/services/video-editing/',
    offset: '86px',
  },
  {
    id: 'website-development',
    title: 'Website Development',
    path: '/services/website-development/',
    offset: '66px',
  },
  {
    id: 'basic-seo',
    title: 'Basic SEO to Business',
    path: '/services/seo/',
    offset: '36px',
  },
];

const TAGLINE_ITEMS = [
  'VIDEO EDITING',
  'WEBSITE DEVELOPMENT',
  'SOCIAL MEDIA MARKETING',
  'PHOTOGRAPHY',
];

export default function OurServices({ settings = {} }) {
  const [selectedId, setSelectedId] = useState(SERVICES[2].id);
  const selectedService = SERVICES.find((s) => s.id === selectedId) || SERVICES[2];

  const waDigits = String(settings.whatsapp || '919363931694').replace(/[^\d]/g, '');
  const waText = encodeURIComponent(
    `Hi EDITNSPOT, I'd like details about ${selectedService.title}.`
  );
  const waHref = `https://wa.me/${waDigits}?text=${waText}`;

  return (
    <section
      id="our-services"
      className="os-section"
      aria-labelledby="our-services-heading"
    >
      <div className="os-ambient" aria-hidden="true" />
      <div className="os-orb os-orb--left" aria-hidden="true" />
      <div className="os-orb os-orb--center-ring" aria-hidden="true" />
      <div className="os-orb os-orb--right-top" aria-hidden="true" />
      <div className="os-orb os-orb--right-bottom" aria-hidden="true" />

      <div className="os-frame">
        <header className="os-header">
          <BrandWordmark withRules className="os-brand-lockup" />

          <p className="os-tagline">
            {TAGLINE_ITEMS.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && (
                  <span className="os-tagline-dot" aria-hidden="true">
                    •
                  </span>
                )}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </p>

          <h2 id="our-services-heading" className="os-title-lockup">
            <span className="os-title-our">Our</span>
            <span className="os-title-services">SERVICES</span>
          </h2>
        </header>

        <div className="os-stage">
          <div className="os-hand-wrap">
            <img
              src="/assets/our-services-hand-480.webp"
              srcSet="/assets/our-services-hand-480.webp 1x, /assets/our-services-hand-960.webp 2x"
              alt="Hand reaching toward EDITNSPOT service cards"
              width={480}
              height={480}
              loading="lazy"
              decoding="async"
              className="os-hand-img"
            />
          </div>

          <ul className="os-cascade" aria-label="EDITNSPOT services list">
            {SERVICES.map((service) => {
              const isSelected = service.id === selectedId;
              return (
                <li
                  key={service.id}
                  className="os-card-slot"
                  style={{ '--os-offset-x': service.offset }}
                >
                  <button
                    type="button"
                    className={`os-card ${isSelected ? 'is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(service.id)}
                  >
                    <span className="os-card-label">{service.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="os-action-bar">
          <p className="os-action-copy">
            Selected: <strong>{selectedService.title}</strong>
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            <Link to={selectedService.path} className="os-action-link">
              <span>Explore {selectedService.title}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/portfolio/" className="os-action-link">
              <span>View Portfolio</span>
              <span aria-hidden="true">→</span>
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="os-action-link"
            >
              <span>Book Now</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
