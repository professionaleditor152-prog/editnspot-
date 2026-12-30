import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { normalizeRouteKey } from '../config/siteConfig';
import BackTrigger from './BackTrigger';
import BrandWordmark from './BrandWordmark';
import { SERVICE_NAV_ITEMS } from '../data/siteRoutes';
import './TopBar.css';

const SERVICE_PATHS = new Set([
  '/services',
  '/services/video-editing',
  '/services/content-writing',
  '/services/website-development',
  '/services/website-creation',
  '/services/social-media-marketing',
  '/services/google-business-profile',
  '/services/seo',
  '/photography-videography',
]);

export default function TopBar({ pathname = '/', onBack }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropWrapRef = useRef(null);
  const closeTimerRef = useRef(null);
  const hoverOpenedAtRef = useRef(0);

  const routeKey = normalizeRouteKey(pathname);
  const isServiceRoute = SERVICE_PATHS.has(routeKey);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [routeKey]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (dropWrapRef.current && !dropWrapRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setServicesOpen((prev) => {
      if (!prev) hoverOpenedAtRef.current = Date.now();
      return true;
    });
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setServicesOpen(false), 160);
  };

  return (
    <header className="ve-topbar">
      <div className="ve-topbar-inner">
        <div className="ve-topbar-left">
          {routeKey !== '/' && (
            <button type="button" className="ve-back-btn" onClick={onBack} aria-label="Go back">
              <BackTrigger visible onBack={onBack} />
              <span aria-hidden="true">←</span>
              <span>Back</span>
            </button>
          )}
          <Link to="/" className="ve-topbar-brand" aria-label="EDITNSPOT Home">
            <BrandWordmark withRules={false} compact priority />
          </Link>
        </div>

        <nav className="ve-nav-desktop" aria-label="Main navigation">
          <Link
            to="/"
            className={`ve-nav-link ${routeKey === '/' ? 'is-active' : ''}`}
            aria-current={routeKey === '/' ? 'page' : undefined}
          >
            Home
          </Link>

          <div
            ref={dropWrapRef}
            className={`ve-nav-dropdown-wrap ${servicesOpen ? 'is-open' : ''}`}
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleCloseDropdown}
          >
            <button
              type="button"
              className={`ve-nav-link ${isServiceRoute ? 'is-active' : ''}`}
              aria-expanded={servicesOpen}
              aria-haspopup="menu"
              onClick={() => {
                if (Date.now() - hoverOpenedAtRef.current < 500) {
                  setServicesOpen(true);
                  return;
                }
                setServicesOpen((prev) => !prev);
              }}
            >
              <span>Services</span>
              <svg className="ve-nav-caret" width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {servicesOpen && (
              <div className="ve-nav-dropdown" role="menu" aria-label="Services submenu">
                {SERVICE_NAV_ITEMS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    role="menuitem"
                    className={`ve-nav-drop-item ${routeKey === normalizeRouteKey(item.path) ? 'is-active' : ''}`}
                  >
                    <span className="ve-nav-drop-title">{item.title}</span>
                    <span className="ve-nav-drop-desc">{item.shortDesc}</span>
                  </Link>
                ))}
                <div className="ve-nav-drop-divider" aria-hidden="true" />
                <Link
                  to="/services/"
                  role="menuitem"
                  className={`ve-nav-drop-item ${routeKey === '/services' ? 'is-active' : ''}`}
                >
                  <span className="ve-nav-drop-title">All Services &amp; Skills Overview →</span>
                  <span className="ve-nav-drop-desc">Compare all 6 equal services, tools &amp; capabilities</span>
                </Link>
              </div>
            )}
          </div>

          <Link
            to="/portfolio/"
            className={`ve-nav-link ${routeKey === '/portfolio' ? 'is-active' : ''}`}
            aria-current={routeKey === '/portfolio' ? 'page' : undefined}
          >
            Portfolio
          </Link>

          <Link
            to="/about/"
            className={`ve-nav-link ${routeKey === '/about' ? 'is-active' : ''}`}
            aria-current={routeKey === '/about' ? 'page' : undefined}
          >
            About
          </Link>

          <Link
            to="/blog/"
            className={`ve-nav-link ${routeKey === '/blog' || routeKey.startsWith('/blog/') ? 'is-active' : ''}`}
            aria-current={routeKey === '/blog' ? 'page' : undefined}
          >
            Blog
          </Link>

          <Link
            to="/contact/"
            className={`ve-nav-link ve-nav-link--cta ${routeKey === '/contact' ? 'is-active' : ''}`}
            aria-current={routeKey === '/contact' ? 'page' : undefined}
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          className="ve-mobile-menu-btn"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      {mobileOpen && (
        <nav className="ve-mobile-drawer" aria-label="Mobile navigation">
          <div className="ve-mobile-drawer-list">
            <Link to="/" className={`ve-mobile-link ${routeKey === '/' ? 'is-active' : ''}`}>
              Home
            </Link>

            <button
              type="button"
              className="ve-mobile-group-btn"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((prev) => !prev)}
            >
              <span>Services</span>
              <span aria-hidden="true">{mobileServicesOpen ? '−' : '+'}</span>
            </button>

            {mobileServicesOpen && (
              <div className="ve-mobile-sublinks">
                {SERVICE_NAV_ITEMS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`ve-mobile-sublink ${routeKey === normalizeRouteKey(item.path) ? 'is-active' : ''}`}
                  >
                    {item.title}
                  </Link>
                ))}
                <Link
                  to="/services/"
                  className={`ve-mobile-sublink ${routeKey === '/services' ? 'is-active' : ''}`}
                >
                  All Services &amp; Skills
                </Link>
              </div>
            )}

            <Link to="/portfolio/" className={`ve-mobile-link ${routeKey === '/portfolio' ? 'is-active' : ''}`}>
              Portfolio
            </Link>
            <Link to="/testimonials/" className={`ve-mobile-link ${routeKey === '/testimonials' ? 'is-active' : ''}`}>
              Testimonials
            </Link>
            <Link to="/about/" className={`ve-mobile-link ${routeKey === '/about' ? 'is-active' : ''}`}>
              About EDITNSPOT
            </Link>
            <Link to="/clients/" className={`ve-mobile-link ${routeKey === '/clients' ? 'is-active' : ''}`}>
              Clients Roster
            </Link>
            <Link to="/blog/" className={`ve-mobile-link ${routeKey === '/blog' || routeKey.startsWith('/blog/') ? 'is-active' : ''}`}>
              Blog &amp; Insights
            </Link>
            <Link to="/contact/" className={`ve-mobile-link ${routeKey === '/contact' ? 'is-active' : ''}`}>
              Contact &amp; Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
