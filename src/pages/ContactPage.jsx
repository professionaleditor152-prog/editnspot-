import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import ClosingCTA from '../components/ClosingCTA';
import { SERVICE_NAV_ITEMS } from '../data/siteRoutes';
import './Pages.css';

export default function ContactPage({ settings = {}, socialLinks = [] }) {
  return (
    <div className="ve-route-view">
      <Breadcrumbs pathname="/contact" />

      <section className="ve-sp-hero" style={{ paddingBottom: '32px' }}>
        <div className="ve-container">
          <p className="ve-eyebrow">Direct Enquiry</p>
          <h1 className="ve-h1">
            Contact &amp; <em>Enquiry</em>
          </h1>
          <p className="ve-sub" style={{ margin: '12px auto 0' }}>
            WhatsApp +91 93639 31694, email professionaleditor152@gmail.com, or send a project brief below for a
            same-day quote and delivery schedule.
          </p>
          <div className="ve-sp-cta-row" style={{ marginTop: '20px' }}>
            {SERVICE_NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="ve-sp-btn-ghost"
                style={{ minHeight: '40px', padding: '7px 14px', fontSize: '13px' }}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
