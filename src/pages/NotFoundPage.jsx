import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '../components/SeoHead';
import './Pages.css';

export default function NotFoundPage() {
  return (
    <div className="ve-route-view">
      <SeoHead
        pathname="/404"
        title="404 — Page Not Found | EDITNSPOT"
        description="The page you requested could not be found on EDITNSPOT."
        noindex
      />
      <section className="ve-sp-hero" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
        <div className="ve-container">
          <p className="ve-eyebrow">404 · Page Not Found</p>
          <h1 className="ve-h1">
            This page doesn&apos;t exist on <em>EDITNSPOT</em>
          </h1>
          <p className="ve-sub" style={{ margin: '12px auto 0' }}>
            The link you opened may have been removed or moved into our dedicated service folders.
          </p>
          <div className="ve-sp-cta-row">
            <Link to="/" className="ve-sp-btn-primary">
              Back to Home →
            </Link>
            <Link to="/services/" className="ve-sp-btn-ghost">
              Explore Services
            </Link>
            <Link to="/portfolio/" className="ve-sp-btn-ghost">
              View Portfolio
            </Link>
            <Link to="/blog/" className="ve-sp-btn-ghost">
              Read Blog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
