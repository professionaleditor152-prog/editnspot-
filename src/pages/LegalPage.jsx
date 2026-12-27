import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import '../pages/Pages.css';

export default function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';
  const pathname = isPrivacy ? '/privacy-policy' : '/terms';

  return (
    <div className="ve-route-view">
      <Breadcrumbs pathname={pathname} />

      <section className="ve-sp-hero" style={{ paddingBottom: '28px' }}>
        <div className="ve-container" style={{ maxWidth: '820px' }}>
          <p className="ve-eyebrow">{isPrivacy ? 'Data & Analytics' : 'Working Agreement'}</p>
          <h1 className="ve-h1">
            {isPrivacy ? (
              <>
                Privacy <em>Policy</em>
              </>
            ) : (
              <>
                Terms of <em>Service</em>
              </>
            )}
          </h1>
          <p className="ve-sub" style={{ margin: '12px auto 0' }}>
            {isPrivacy
              ? 'How EDITNSPOT handles contact enquiries, website analytics, WhatsApp handoffs, and client media files.'
              : 'Clear project workflow, revisions, ownership rights, and payment expectations for EDITNSPOT services.'}
          </p>
        </div>
      </section>

      <section className="ve-section" style={{ paddingTop: '12px' }}>
        <div className="ve-article-wrap">
          {isPrivacy ? (
            <div className="ve-article-content">
              <div className="ve-glass-card ve-sp-card" style={{ marginBottom: '22px' }}>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--muted)' }}>
                  Last updated: December 2026 · Operated by Naveen, founder of EDITNSPOT (Tamil Nadu, India).
                  Contact: <a href="mailto:professionaleditor152@gmail.com" style={{ color: 'var(--gold-hi)' }}>professionaleditor152@gmail.com</a>
                </p>
              </div>

              <h2>1. Information You Share With Us</h2>
              <p>
                When you submit the enquiry form on our website, message via WhatsApp, or email us with raw footage,
                brand logos, or website requirements, we collect only the contact details and project context needed to
                reply with a quote and deliver the requested work.
              </p>

              <h2>2. Client Media, Testimonials &amp; Third-Party Services</h2>
              <p>
                Client footage, logos, names, and testimonials are showcased publicly only with client permission.
                Embedded showcase videos are hosted on Wistia and form submissions/content records are stored in
                Supabase with role-based Row Level Security.
              </p>

              <h2>3. Privacy-Friendly Analytics</h2>
              <p>
                We measure basic page views, WhatsApp button clicks, and enquiry form submissions to understand which
                service pages help visitors most. We do not sell personal data or run invasive cross-site tracking ads.
              </p>

              <h2>4. Your Choices</h2>
              <p>
                You may ask us to update or delete any enquiry record, client sample, or testimonial featuring your
                brand at any time by writing to{' '}
                <a href="mailto:professionaleditor152@gmail.com" style={{ color: 'var(--gold-hi)' }}>
                  professionaleditor152@gmail.com
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="ve-article-content">
              <div className="ve-glass-card ve-sp-card" style={{ marginBottom: '22px' }}>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--muted)' }}>
                  Effective: December 2026 · EDITNSPOT provides creative video editing, content writing, website
                  development, website creation, Google Business Profile setup, and basic SEO services.
                </p>
              </div>

              <h2>1. Scope, Pricing &amp; Revisions</h2>
              <p>
                Every project starts with a written confirmation covering deliverables, turnaround time, included
                revision rounds, and fee before production begins. Out-of-scope edits or extra deliverables are quoted
                transparently before proceeding.
              </p>

              <h2>2. Client Footage, Music Licensing &amp; Medical/Legal Accuracy</h2>
              <p>
                Clients remain responsible for confirming copyright permission on supplied clips, product claims,
                background music licensing requirements, and factual accuracy (especially healthcare/medical guidance).
                Patient photos or identifiers must never be sent for public editing without written patient consent.
              </p>

              <h2>3. Google Business Profile Ownership</h2>
              <p>
                For Google Business Profile setup, the client business always owns the primary Google account and
                completes Google verification directly. We never hold client profiles hostage under personal logins.
              </p>

              <h2>4. Honest SEO &amp; Growth Expectations</h2>
              <p>
                Creative editing, clean websites, and technical SEO improve clarity and search readiness under Google
                Search Essentials. No ethical provider can guarantee exact #1 search positions, view counts, or sales
                outcomes.
              </p>
            </div>
          )}

          <div className="ve-sp-cta-row" style={{ marginTop: '32px' }}>
            <Link to="/services/" className="ve-sp-btn-primary">
              Browse All Services →
            </Link>
            <Link to="/contact/" className="ve-sp-btn-ghost">
              Contact EDITNSPOT
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
