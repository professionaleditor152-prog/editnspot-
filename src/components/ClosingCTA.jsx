import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { submitContactMessage } from '@cms/cmsStore';
import SpecularButton from './SpecularButton';
import EyeFollowButton from './EyeFollowButton';
import SocialShareButtons from './SocialShareButtons';
import { WhatsAppPlug } from './ui/whatsapp-plug';

function ConnectIcon({ type }) {
  switch (type) {
    case 'email':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8 11v6M8 7.5v.5M12 17v-6m0 2c0-1.5 1-2.5 2.4-2.5 1.4 0 2.1 1 2.1 2.6V17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'google':
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.5 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h4.8a4.1 4.1 0 0 1-1.8 2.7v2.3h2.9c1.7-1.6 2.6-3.9 2.6-6.7Z" fill="currentColor" />
          <path d="M12 20.8c2.4 0 4.4-.8 5.9-2.2l-2.9-2.3c-.8.5-1.8.9-3 .9-2.3 0-4.3-1.6-5-3.7H4v2.3a8.8 8.8 0 0 0 8 5Z" fill="currentColor" opacity="0.85" />
          <path d="M7 13.5a5.3 5.3 0 0 1 0-3.4V7.8H4a8.8 8.8 0 0 0 0 8l3-2.3Z" fill="currentColor" opacity="0.7" />
          <path d="M12 6.8c1.3 0 2.5.4 3.4 1.3l2.5-2.5A8.6 8.6 0 0 0 12 3.2a8.8 8.8 0 0 0-8 4.6l3 2.3c.7-2.1 2.7-3.3 5-3.3Z" fill="currentColor" opacity="0.9" />
        </svg>
      );
  }
}

export default function ClosingCTA({ settings, socialLinks = [] }) {
  const digits = String(settings.whatsapp || '919363931694').replace(/[^\d]/g, '');
  const message = encodeURIComponent(
    settings.whatsappText || 'Hi Naveen, I saw your portfolio and want a quote.'
  );
  const waHref = `https://wa.me/${digits}?text=${message}`;
  const phoneHref = `tel:${settings.phone || '+919363931694'}`;

  const [msgForm, setMsgForm] = useState({ name: '', email: '', phone: '', subject: '', body: '' });
  const [msgStatus, setMsgStatus] = useState(null);
  const [sending, setSending] = useState(false);

  const connectLinks = [
    settings.email && {
      key: 'email',
      type: 'email',
      label: settings.email,
      href: `mailto:${settings.email}`,
      external: false,
    },
    ...socialLinks.map((s) => ({
      key: s.id,
      type: s.icon_type || 'google',
      label: s.label || s.platform,
      href: s.url,
      external: true,
    })),
  ].filter(Boolean);

  const handleSend = async (e) => {
    e.preventDefault();
    setSending(true);
    setMsgStatus(null);
    try {
      await submitContactMessage(msgForm);
      setMsgForm({ name: '', email: '', phone: '', subject: '', body: '' });
      setMsgStatus({ type: 'ok', text: 'Message received! We will reply shortly.' });
    } catch (err) {
      setMsgStatus({ type: 'err', text: err?.message || 'Could not send message.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="cta" className="ve-cta">
      <div className="ve-container">
        <p className="ve-eyebrow">{settings.ctaEyebrow || "Let's work together"}</p>

        <h2 className="ve-cta-title">
          {settings.ctaTitle || 'Ready to turn your next video into your best one?'}
        </h2>

        <p className="ve-sub">
          {settings.ctaSub ||
            "Tell me about your brand. You'll get a quote and a delivery time on the same day."}
        </p>

        <div className="ve-cta-actions">
          <WhatsAppPlug
            whatsapp={settings.whatsapp}
            whatsappText={settings.whatsappText}
            label="Chat on WhatsApp"
          />

          <EyeFollowButton text="Get in touch" href={waHref} external />

          <SpecularButton href={phoneHref} size="lg" radius={999}>
            Call Now
          </SpecularButton>
        </div>

        <form
          onSubmit={handleSend}
          className="ve-glass-card"
          style={{
            maxWidth: '560px',
            margin: '32px auto 24px',
            padding: '20px',
            textAlign: 'left',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <h3 style={{ margin: 0, fontSize: '16px' }}>Send a Project Inquiry</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '10px' }}>
            <input
              type="text"
              placeholder="Your name *"
              value={msgForm.name}
              onChange={(e) => setMsgForm({ ...msgForm, name: e.target.value })}
              required
              style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: 'inherit' }}
            />
            <input
              type="email"
              placeholder="Your email *"
              value={msgForm.email}
              onChange={(e) => setMsgForm({ ...msgForm, email: e.target.value })}
              required
              style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: 'inherit' }}
            />
          </div>
          <textarea
            rows={3}
            placeholder="Tell me about your reels, promo, or retainer goals *"
            value={msgForm.body}
            onChange={(e) => setMsgForm({ ...msgForm, body: e.target.value })}
            required
            style={{ padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', color: 'inherit' }}
          />
          {msgStatus && (
            <div style={{ fontSize: '13px', color: msgStatus.type === 'ok' ? '#86efac' : '#fca5a5' }}>
              {msgStatus.text}
            </div>
          )}
          <button
            type="submit"
            disabled={sending}
            style={{
              padding: '10px 18px',
              borderRadius: '999px',
              border: 0,
              background: 'var(--accent, #e8c547)',
              color: '#0a0a0a',
              fontWeight: 600,
              cursor: 'pointer',
              alignSelf: 'flex-start',
            }}
          >
            {sending ? 'Sending…' : 'Send Message'}
          </button>
        </form>

        {connectLinks.length > 0 && (
          <div className="ve-connect-row" aria-label="Connect options">
            {connectLinks.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="ve-connect-pill"
              >
                <span className="ve-connect-icon">
                  <ConnectIcon type={item.type} />
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        )}

        <SocialShareButtons />

        <div style={{ marginTop: '28px', fontSize: '12px', color: 'var(--muted)', display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <span>{settings.footerText || '© 2026 EDITNSPOT'}</span>
          <Link to="/admin" style={{ color: 'var(--accent, #e8c547)', textDecoration: 'underline' }}>
            Admin CMS
          </Link>
        </div>
      </div>
    </section>
  );
}
