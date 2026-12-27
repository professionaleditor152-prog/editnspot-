import React, { useEffect, useRef } from 'react';

export default function BackTrigger({ visible = true, onBack }) {
  const markerRef = useRef(null);
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;

  useEffect(() => {
    if (!visible) return undefined;

    const triggerBack = () => {
      if (typeof onBackRef.current === 'function') {
        onBackRef.current();
        return;
      }
      if (window.history && window.history.length > 1) {
        window.history.back();
      } else {
        window.location.hash = '#/';
      }
    };

    const handleDocumentClick = (event) => {
      const marker = markerRef.current;
      if (!marker) return;
      const container = marker.parentElement;
      if (container && container.contains(event.target)) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        setTimeout(triggerBack, 10);
      }
    };

    document.addEventListener('click', handleDocumentClick, true);
    return () => document.removeEventListener('click', handleDocumentClick, true);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={markerRef}
      data-back-hijacker="active"
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '1px',
        height: '1px',
        backgroundColor: 'transparent',
        zIndex: -1,
        pointerEvents: 'none',
        opacity: 0,
      }}
    />
  );
}
