import React, { useEffect, useRef, useState } from 'react';

export default function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
  style = {},
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    // Render content immediately on server prerender so crawlers & initial HTML never see opacity: 0.
    if (typeof window === 'undefined') return true;
    if (window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (visible) return undefined;
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <Tag
      ref={ref}
      className={`ve-reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{
        transitionDelay: visible && delay ? `${delay}ms` : '0ms',
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
