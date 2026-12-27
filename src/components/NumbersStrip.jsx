import React from 'react';
import Reveal from './Reveal';
import useInView from '../hooks/useInView';
import useCountUp from '../hooks/useCountUp';

function NumberCard({ item, active, index }) {
  const count = useCountUp(item.value, active, 1600);
  const delay = Math.min(index * 80, 480);
  const isBadgeStat = Boolean(item.icon_url) || item.id === 'num-6' || /singapore/i.test(String(item.label || ''));

  if (isBadgeStat) {
    return (
      <Reveal delay={delay}>
        <div className="ve-glass-card ve-number-card ve-number-card--badge">
          <img
            src={item.icon_url || '/singapore-experience.png'}
            alt={item.label || 'Singapore Work Experience'}
            width={42}
            height={42}
            loading="lazy"
            decoding="async"
            className="ve-number-png"
          />
          <div className="ve-number-badge-title">
            Gained <span className="ve-number-suffix">Singapore</span>
          </div>
          <div className="ve-number-label" style={{ marginTop: 4 }}>
            Work Experience
          </div>
        </div>
      </Reveal>
    );
  }

  return (
    <Reveal delay={delay}>
      <div className="ve-glass-card ve-number-card">
        <div className="ve-number-val">
          {count}
          <span className="ve-number-suffix">{item.suffix || ''}</span>
        </div>
        <div className="ve-number-label">{item.label}</div>
      </div>
    </Reveal>
  );
}

export default function NumbersStrip({ numbers }) {
  const [ref, inView] = useInView({ threshold: 0.2, once: true });

  return (
    <section id="numbers" className="ve-section ve-numbers-section" ref={ref}>
      <div className="ve-container">
        <div className="ve-numbers-grid">
          {numbers.map((item, idx) => (
            <NumberCard key={item.id || idx} item={item} active={inView} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
