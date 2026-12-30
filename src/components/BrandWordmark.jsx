import React from 'react';
import './BrandWordmark.css';

export default function BrandWordmark({
  withRules = true,
  compact = false,
  priority = false,
  className = '',
}) {
  const img = (
    <img
      src="/editnspot-logo.webp"
      alt="EDITNSPOT"
      width={372}
      height={61}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchpriority={priority ? 'high' : undefined}
      draggable={false}
      className={`ve-brand-logo-img ${compact ? 've-brand-logo-img--compact' : ''} ${
        !withRules ? className : ''
      }`.trim()}
    />
  );

  if (!withRules) return img;

  return (
    <div className={`ve-brand-lockup ${className}`.trim()}>
      <span className="ve-brand-lockup__rule" aria-hidden="true" />
      {img}
      <span className="ve-brand-lockup__rule ve-brand-lockup__rule--right" aria-hidden="true" />
    </div>
  );
}
