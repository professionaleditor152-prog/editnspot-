import React, { useMemo, useState } from 'react';
import VideoPlayer from '@cms/VideoPlayer';
import SpecularButton from './SpecularButton';
import EyeFollowButton from './EyeFollowButton';
import ArrowFillButton from './ArrowFillButton';
import BrandWordmark from './BrandWordmark';
import Logo3DCarousel from './Logo3DCarousel';
import { CINEMA_ACTOR_LOGOS, HOME_CLINIC_LOGOS } from '../data/seed';
import './Hero.css';

const HERO_PILLS = [
  { id: 'video', label: 'Video Editing' },
  { id: 'web', label: 'Website Development' },
  { id: 'writing', label: 'Content Writing' },
  { id: 'social', label: 'Social Media Marketing' },
];

function PillIcon({ id }) {
  switch (id) {
    case 'video':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.9" />
          <polygon points="10,9 16,12 10,15" fill="currentColor" />
        </svg>
      );
    case 'web':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 8L4 12l4 4M16 8l4 4-4 4M13.5 6l-3 12" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'social':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M3 11v2a1 1 0 0 0 1 1h2l4 4v-9l8-4v14l-8-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 9.5a4 4 0 0 1 0 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'writing':
    default:
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function Hero({ settings, clients = [] }) {
  const [avatarVisible, setAvatarVisible] = useState(true);

  const clinicLogos = useMemo(() => {
    const withLogos = clients.filter((c) => Boolean(c.logoUrl));
    return withLogos.length > 0 ? withLogos : HOME_CLINIC_LOGOS;
  }, [clients]);

  return (
    <section id="hero" className="ve-hero">
      <div className="ve-hero-inner">
        <BrandWordmark withRules priority />

        {avatarVisible && (
          <img
            src={settings.logoUrl || '/naveen-portrait.jpg'}
            alt={settings.siteName || 'Naveen — Video Editor at EDITNSPOT'}
            width={54}
            height={54}
            loading="eager"
            decoding="sync"
            fetchpriority="high"
            className="ve-hero-avatar"
            onError={() => setAvatarVisible(false)}
          />
        )}

        <p className="ve-hero-eyebrow ve-hero-fade">NAVEEN</p>

        <a
          href="https://www.instagram.com/naveen_pedia?gwpx=cGlsNjBuYXJ2bnBv"
          target="_blank"
          rel="me noopener noreferrer"
          className="ve-hero-founder-link ve-hero-fade"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
            <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
          </svg>
          <span>Founder of Naveen Pedia</span>
          <span aria-hidden="true">↗</span>
        </a>

        <h1 className="ve-hero-h1 ve-hero-fade ve-hero-fade--2">
          India&apos;s Most Promising
          <br />
          <em>Freelancer</em>
        </h1>

        <p className="ve-hero-sub ve-hero-fade ve-hero-fade--3">
          Hi, I&apos;m Naveen, the creator behind EDITNSPOT. I help brands grow with
          scroll-stopping video editing, high-converting websites and content that sells.
        </p>

        <ul className="ve-hero-chips ve-hero-fade ve-hero-fade--4" aria-label="Core capabilities">
          {HERO_PILLS.map((pill) => (
            <li key={pill.id} className="ve-hero-chip">
              <span className="ve-hero-chip-icon">
                <PillIcon id={pill.id} />
              </span>
              <span>{pill.label}</span>
            </li>
          ))}
        </ul>

        <div className="ve-hero-actions">
          <ArrowFillButton btnText="View My Work" href="/portfolio" />

          <SpecularButton href="/testimonials" size="lg" radius={18}>
            Client Stories
          </SpecularButton>

          <EyeFollowButton text="Let's Work Together" href="/contact" />
        </div>

        <p className="ve-hero-trust ve-hero-fade ve-hero-fade--5">
          Trusted by hospitals, academies &amp; growing brands
        </p>

        {settings.heroVideoId && (
          <div
            className="ve-hero-video-showcase"
            style={{
              width: '100%',
              maxWidth: '720px',
              margin: '28px auto 8px',
            }}
          >
            <VideoPlayer videoId={settings.heroVideoId} lazy={false} />
          </div>
        )}

        {clinicLogos.length > 0 && (
          <div className="ve-hero-brands" aria-label="Clinics and brands">
            <Logo3DCarousel
              clients={clinicLogos}
              direction="right"
              itemHeight={32}
              gap={26}
              speed={28}
              minScale={0.72}
              maxScale={1.25}
              maxBlur={2}
            />
          </div>
        )}

        {CINEMA_ACTOR_LOGOS.length > 0 && (
          <div className="ve-hero-brands" aria-label="Cinema actors and actresses" style={{ marginTop: '8px' }}>
            <p className="ve-hero-trust" style={{ marginBottom: '4px' }}>
              Cinema Actors &amp; Actresses
            </p>
            <Logo3DCarousel
              clients={CINEMA_ACTOR_LOGOS}
              direction="right"
              itemHeight={30}
              gap={28}
              speed={26}
              minScale={0.72}
              maxScale={1.25}
              maxBlur={2}
            />
          </div>
        )}

        <a href="#numbers" className="ve-scroll-hint" aria-label="Scroll to stats">
          <span>Scroll</span>
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
