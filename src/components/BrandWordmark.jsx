import React from 'react';
import './BrandWordmark.css';

function GlobeOIcon() {
  return (
    <svg
      className="ve-brand-lockup__globe"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="14.5" stroke="currentColor" strokeWidth="2.4" />
      <ellipse cx="18" cy="18" rx="7.2" ry="14.5" stroke="currentColor" strokeWidth="1.9" />
      <line x1="3.5" y1="18" x2="32.5" y2="18" stroke="currentColor" strokeWidth="1.9" />
      <line x1="6.2" y1="11" x2="29.8" y2="11" stroke="currentColor" strokeWidth="1.6" />
      <line x1="6.2" y1="25" x2="29.8" y2="25" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export default function BrandWordmark({ withRules = true, compact = false }) {
  const wordmark = (
    <span
      className={`ve-brand-lockup__text ${compact ? 've-brand-lockup__text--compact' : ''}`}
      aria-label="EDITNSPOT"
    >
      <span className="ve-brand-lockup__base">EDITN</span>
      <span className="ve-brand-lockup__spot">
        SP
        <GlobeOIcon />
        T
      </span>
    </span>
  );

  if (!withRules) return wordmark;

  return (
    <div className="ve-brand-lockup">
      <span className="ve-brand-lockup__rule" aria-hidden="true" />
      {wordmark}
      <span className="ve-brand-lockup__rule ve-brand-lockup__rule--right" aria-hidden="true" />
    </div>
  );
}
