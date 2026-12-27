import React, { useEffect, useRef } from 'react';
import VideoPlayer from '@cms/VideoPlayer';
import { prefetchWistiaMedia } from '@cms/wistiaLoader';
import { isPlayableVideo } from '../lib/youtube';

export default function VideoModal({
  isOpen,
  items = [],
  currentIndex = 0,
  whatsapp = '919363931694',
  onClose,
  onNavigate,
}) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const openerRef = useRef(null);

  const item = items[currentIndex] || null;
  const hasPrev = items.length > 1 && currentIndex > 0;
  const hasNext = items.length > 1 && currentIndex < items.length - 1;

  useEffect(() => {
    if (!isOpen) return;
    const currentHid = items[currentIndex]?.video?.wistia_hashed_id;
    const nextHid = items[currentIndex + 1]?.video?.wistia_hashed_id;
    if (currentHid) prefetchWistiaMedia(currentHid);
    if (nextHid) prefetchWistiaMedia(nextHid);
  }, [isOpen, currentIndex, items]);

  useEffect(() => {
    if (!isOpen) return undefined;

    openerRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'ArrowLeft' && hasPrev) {
        e.preventDefault();
        onNavigate(currentIndex - 1);
        return;
      }

      if (e.key === 'ArrowRight' && hasNext) {
        e.preventDefault();
        onNavigate(currentIndex + 1);
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], iframe, video, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (openerRef.current && typeof openerRef.current.focus === 'function') {
        openerRef.current.focus();
      }
    };
  }, [isOpen, currentIndex, hasPrev, hasNext, onClose, onNavigate]);

  if (!isOpen || !item) return null;

  const hasVideo = Boolean(item.videoId || item.video || isPlayableVideo(item.url));
  const vertical = Boolean(item.vertical);
  const aspectOverride = vertical ? '9:16' : '16:9';

  const cleanWhatsapp = String(whatsapp || '919363931694').replace(/[^0-9]/g, '') || '919363931694';
  const waText = item.title
    ? `Hi Naveen, I liked "${item.title}" on your portfolio and want a similar edit.`
    : 'Hi Naveen, I saw your portfolio and want a quote.';
  const waHref = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(waText)}`;

  return (
    <div
      className="ve-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title || 'Video player'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className={`ve-modal-shell ${vertical ? 've-modal-shell--vertical' : 've-modal-shell--wide'}`}
      >
        <div className="ve-modal-head">
          <div className="ve-modal-meta">
            {item.title && <h3 className="ve-modal-title">{item.title}</h3>}
            {item.subtitle && <p className="ve-modal-sub">{item.subtitle}</p>}
          </div>
          <div className="ve-modal-actions">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="ve-modal-wa-btn"
              aria-label={`Chat on WhatsApp about ${item.title || 'this video'}`}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm5.82 14.07c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.02-1.31-4.99-4.37-5.14-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.05-2.52.27-.3.6-.38.8-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.05.91 2.2.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.53-.15.15-.31.31-.13.61.18.3.79 1.31 1.7 2.12 1.17 1.04 2.15 1.37 2.46 1.52.3.15.48.13.66-.08.18-.2.75-.88.95-1.18.2-.3.4-.25.67-.15.28.1 1.76.83 2.06.98.3.15.5.23.57.35.08.13.08.73-.16 1.41z" />
              </svg>
              <span>WhatsApp</span>
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              className="ve-modal-close"
              onClick={onClose}
              aria-label="Close video modal"
            >
              ×
            </button>
          </div>
        </div>

        <div className={`ve-modal-stage ${vertical ? 'is-vertical' : 'is-wide'}`}>
          {hasVideo ? (
            <VideoPlayer
              key={item.videoId || item.url || item.title}
              videoId={item.videoId}
              video={item.video}
              fallbackUrl={item.url}
              posterUrl={item.posterUrl}
              title={item.title}
              config={{ ...(item.playerConfig || {}), aspectRatio: aspectOverride, muted: Boolean(item.playerConfig?.autoplay) }}
              lazy={false}
              eagerMount
              style={{ width: '100%', height: '100%' }}
            />
          ) : item.imageUrl ? (
            <img
              src={item.imageUrl}
              alt={item.title || 'Client testimonial screenshot'}
              className="ve-modal-image"
            />
          ) : (
            <div className="ve-modal-empty">
              <div className="ve-modal-empty-icon" aria-hidden="true">▶</div>
              <p className="ve-modal-empty-title">Video link not added yet</p>
              <p className="ve-modal-empty-desc">
                Open <strong>/admin</strong> to upload a video to Wistia or link one for{' '}
                <span>{item.title || 'this item'}</span>.
              </p>
            </div>
          )}
        </div>

        {items.length > 1 && (
          <div className="ve-modal-nav">
            <button
              type="button"
              className="ve-modal-nav-btn"
              onClick={() => onNavigate(currentIndex - 1)}
              disabled={!hasPrev}
              aria-label="Previous video"
            >
              ← Prev
            </button>
            <span className="ve-modal-counter">
              {currentIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              className="ve-modal-nav-btn"
              onClick={() => onNavigate(currentIndex + 1)}
              disabled={!hasNext}
              aria-label="Next video"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
