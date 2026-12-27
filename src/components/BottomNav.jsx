import React from 'react';
import { normalizeRouteKey } from '../config/siteConfig';
import { WhatsAppIcon } from './ui/whatsapp-plug';
import './BottomNav.css';

const NAV_ITEMS = [
  { path: '/', label: 'Home', icon: 'home', matchPaths: ['/'] },
  { path: '/portfolio/', label: 'Portfolio', icon: 'portfolio', matchPaths: ['/portfolio'] },
  { path: '/testimonials/', label: 'Testimonials', icon: 'testimonials', matchPaths: ['/testimonials'] },
  {
    path: '/services/',
    label: 'Services',
    icon: 'services',
    matchPaths: [
      '/services',
      '/services/video-editing',
      '/services/content-writing',
      '/services/website-development',
      '/services/website-creation',
      '/services/social-media-marketing',
      '/services/google-business-profile',
      '/services/seo',
      '/photography-videography',
    ],
  },
  { path: '/contact/', label: 'Contact', icon: 'contact', matchPaths: ['/contact'] },
];

function NavIcon({ name }) {
  switch (name) {
    case 'home':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'portfolio':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20.2 6 3 11l-.9-2.4c-.3-.9.2-1.8 1-2.1l13.4-4.9c.9-.3 1.8.2 2.1 1L20.2 6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.2 5.3 9.3 9m3.1-5.8 3.1 3.7M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'testimonials':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M9 10h6M9 13h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'services':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="6" cy="6" r="3" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="1.8" />
          <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'contact':
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export default function BottomNav({ pathname = '/', onNavigate, settings }) {
  const digits = String(settings?.whatsapp || '919363931694').replace(/[^\d]/g, '');
  const message = encodeURIComponent(
    settings?.whatsappText || 'Hi Naveen, I saw your portfolio and want a quote.'
  );
  const waHref = `https://wa.me/${digits}?text=${message}`;
  const routeKey = normalizeRouteKey(pathname);

  return (
    <div className="ve-bottom-dock">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="ve-wa-float-pill"
      >
        <span className="ve-wa-float-icon">
          <WhatsAppIcon size={18} />
        </span>
        <span>WhatsApp</span>
      </a>

      <nav className="ve-bottom-nav" aria-label="Quick page navigation">
        {NAV_ITEMS.map((item) => {
          const active = item.matchPaths.includes(routeKey);
          return (
            <a
              key={item.path}
              href={item.path}
              aria-label={item.label}
              title={item.label}
              aria-current={active ? 'page' : undefined}
              className={`ve-bottom-tab ${active ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(item.path);
              }}
            >
              <NavIcon name={item.icon} />
            </a>
          );
        })}
      </nav>
    </div>
  );
}
