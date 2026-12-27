import React from 'react';
import { Link } from 'react-router-dom';
import BrandWordmark from './BrandWordmark';
import { SERVICE_NAV_ITEMS } from '../data/siteRoutes';
import './SiteFooter.css';

export default function SiteFooter({ settings = {}, socialLinks = [] }) {
  const digits = String(settings.whatsapp || '919363931694').replace(/[^\d]/g, '');
  const waHref = `https://wa.me/${digits}?text=${encodeURIComponent(
    settings.whatsappText || 'Hi Naveen, I saw EDITNSPOT and want a quote.'
  )}`;

  return (
    <footer className="ve-footer" aria-label="Site footer">
      <div className="ve-footer-grid">
        <div className="ve-footer-brand">
          <Link to="/" aria-label="EDITNSPOT Home" style={{ display: 'inline-block', textDecoration: 'none' }}>
            <BrandWordmark withRules={false} />
          </Link>
          <p>
            EDITNSPOT by Naveen — Video Editing, Content Writing, Website Development, Website Creation, Google
            Business Profile Setup &amp; Basic SEO. Based in Tamil Nadu, India · Serving India, Singapore &amp; Worldwide
            Remote Clients.
          </p>
        </div>

        <div>
          <h3 className="ve-footer-heading">Services</h3>
          <ul className="ve-footer-list">
            {SERVICE_NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="ve-footer-link">
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/services/" className="ve-footer-link">
                All Services Overview
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="ve-footer-heading">Explore</h3>
          <ul className="ve-footer-list">
            <li>
              <Link to="/" className="ve-footer-link">Home</Link>
            </li>
            <li>
              <Link to="/portfolio/" className="ve-footer-link">Portfolio</Link>
            </li>
            <li>
              <Link to="/about/" className="ve-footer-link">About EDITNSPOT</Link>
            </li>
            <li>
              <Link to="/testimonials/" className="ve-footer-link">Testimonials</Link>
            </li>
            <li>
              <Link to="/blog/" className="ve-footer-link">Blog &amp; Insights</Link>
            </li>
            <li>
              <Link to="/contact/" className="ve-footer-link">Contact</Link>
            </li>
            <li>
              <Link to="/privacy-policy/" className="ve-footer-link">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms/" className="ve-footer-link">Terms of Service</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="ve-footer-heading">Connect</h3>
          <ul className="ve-footer-list">
            <li>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="ve-footer-link">
                WhatsApp: +91 93639 31694
              </a>
            </li>
            {settings.email && (
              <li>
                <a href={`mailto:${settings.email}`} className="ve-footer-link">
                  {settings.email}
                </a>
              </li>
            )}
            {socialLinks.map((s) => (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="me noopener noreferrer" className="ve-footer-link">
                  {s.platform}: {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ve-footer-bottom">
        <span>{settings.footerText || '© 2026 EDITNSPOT · Built by Naveen'}</span>
        <span>Tamil Nadu, India · Serving India, Singapore &amp; Worldwide Remote</span>
      </div>
    </footer>
  );
}
