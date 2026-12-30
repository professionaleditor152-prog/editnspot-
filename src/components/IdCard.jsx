import React, { useState } from 'react';
import BrandWordmark from './BrandWordmark';
import './IdCard.css';

const ME = {
  name: 'Naveen',
  skills: ['Video Editor', 'Website Developer', 'Content Creator'],
  brand: 'EDITNSPOT',
  phone: '9363931694',
  site: 'www.naveenvideoeditor.com',
  photo: '/naveen-portrait.jpg',
};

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
          <BrandWordmark withRules={false} compact className="ve-id-brand-lockup" />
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
