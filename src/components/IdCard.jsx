import React, { useState } from 'react';
import './IdCard.css';

const ME = {
  name: 'Naveen',
  skills: ['Video Editor', 'Website Developer', 'Content Creator'],
  brand: 'EDITNSPOT',
  phone: '9363931694',
  site: 'www.naveenvideoeditor.com',
  photo: '/naveen-portrait.jpg',
};

function BrandGlobeO() {
  return (
    <svg
      className="ve-id-globe"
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

export default function IdCard({ phone }) {
  const [imgError, setImgError] = useState(false);

  const displayPhone =
    String(phone || ME.phone).replace(/^\+?91/, '').replace(/\s+/g, '') || ME.phone;

  return (
    <div className="ve-id-stage">
      <div
        role="img"
        aria-label={`${ME.name} — ${ME.skills.join(', ')} at ${ME.brand} ID card`}
        className="ve-id-pendulum"
      >
        <div className="ve-id-lanyard" aria-hidden="true" />
        <div className="ve-id-clip" aria-hidden="true" />
        <div className="ve-id-badge">
          <div className="ve-id-slot" aria-hidden="true" />
          <p className="ve-id-wordmark" aria-label="EDITNSPOT">
            <span className="ve-id-wordmark-base">EDITN</span>
            <span className="ve-id-wordmark-spot">
              SP
              <BrandGlobeO />
              T
            </span>
          </p>
          <div className="ve-id-avatar">
            {ME.photo && !imgError ? (
              <img
                src={ME.photo}
                alt={ME.name}
                width={112}
                height={112}
                loading="eager"
                decoding="async"
                fetchpriority="high"
                draggable={false}
                onError={() => setImgError(true)}
              />
            ) : (
              ME.name[0]
            )}
          </div>
          <h3 className="ve-id-name">{ME.name}</h3>
          <div className="ve-id-skills" aria-label="Core skills">
            {ME.skills.map((skill) => (
              <span key={skill} className="ve-id-skill-tag">
                {skill}
              </span>
            ))}
          </div>
          <div className="ve-id-footer">
            <p>+91 {displayPhone}</p>
            <p>{ME.site}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
