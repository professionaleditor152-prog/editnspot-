import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  fetchPublishedTestimonials,
  subscribeTestimonialChanges,
} from '../lib/testimonialStore';
import { ensureFontsLoaded } from '../lib/fonts';
import type { FlyerRect, Testimonial } from '../types/testimonial';
import CorridorRoom, { type CorridorRoomHandle } from './CorridorRoom';
import ListView from './ListView';
import TestimonialPlayer from './TestimonialPlayer';

export interface TestimonialHallWidgetProps {
  accent?: string;
  autoplayOnOpen?: boolean;
}

export default function TestimonialHallWidget({
  accent = '#B8893E',
  autoplayOnOpen = false,
}: TestimonialHallWidgetProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const roomRef = useRef<CorridorRoomHandle | null>(null);

  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [roomReady, setRoomReady] = useState(false);
  const [veilOpen, setVeilOpen] = useState(false);
  const [isCompact, setIsCompact] = useState(false);
  const [viewMode, setViewMode] = useState<'gallery' | 'list'>('gallery');
  const [lastSlotKey, setLastSlotKey] = useState<string | null>(null);
  const [playerState, setPlayerState] = useState<{
    item: Testimonial;
    flyerRect: FlyerRect | null;
  } | null>(null);

  const loadTestimonials = useCallback(async () => {
    try {
      const rows = await fetchPublishedTestimonials();
      setTestimonials(rows);
    } catch {
      setTestimonials([]);
    } finally {
      setDataLoaded(true);
    }
  }, []);

  useEffect(() => {
    ensureFontsLoaded();
    loadTestimonials();
    return subscribeTestimonialChanges(() => {
      loadTestimonials();
    });
  }, [loadTestimonials]);

  // Container-query ResizeObserver fallback for --u scaling & responsive compact breakpoint
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return undefined;

    const updateMetrics = () => {
      const rect = el.getBoundingClientRect();
      const w = rect.width || window.innerWidth;
      const h = rect.height || window.innerHeight;
      const portrait = h > w;
      const compact = w < 820 || (portrait && w <= 1100) || (!portrait && h <= 500);
      setIsCompact(compact);

      const u = compact ? 1 : Math.min(w / 1440, h / 900);
      el.style.setProperty('--u', `${u}px`);
    };

    updateMetrics();
    const ro = new ResizeObserver(updateMetrics);
    ro.observe(el);
    window.addEventListener('resize', updateMetrics);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateMetrics);
    };
  }, []);

  const handleRoomReady = useCallback(() => {
    setRoomReady(true);
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVeilOpen(true);
    } else {
      requestAnimationFrame(() => setVeilOpen(true));
    }
  }, []);

  const handleFocusChange = useCallback((slotKey: string | null) => {
    if (slotKey) setLastSlotKey(slotKey);
  }, []);

  const handleOpenPlayer = useCallback(
    (item: Testimonial, slotKey: string | null, flyerRect: FlyerRect | null) => {
      if (slotKey) setLastSlotKey(slotKey);
      setPlayerState({ item, flyerRect });
    },
    []
  );

  const handleClosePlayer = useCallback(() => {
    setPlayerState(null);
  }, []);

  const activeView: 'gallery' | 'list' | 'player' = playerState
    ? 'player'
    : viewMode;

  const isEmpty = dataLoaded && testimonials.length === 0;

  return (
    <div
      ref={rootRef}
      className={`ne-hall-root ${isCompact ? 'is-compact' : ''}`}
      style={{ '--gold': accent } as React.CSSProperties}
    >
      {!dataLoaded && (
        <div className="ne-hall-loader" role="status" aria-live="polite">
          <div className="ne-hall-spinner" />
          <span>Entering Testimonial Hall…</span>
        </div>
      )}

      {isEmpty ? (
        <div
          className="ne-hall-loader"
          style={{ gap: 10, padding: 24, textAlign: 'center' }}
        >
          <p className="ne-kicker" style={{ margin: 0 }}>
            EDITNSPOT
          </p>
          <h2 className="ne-list-title" style={{ fontSize: 32 }}>
            No published testimonials yet
          </h2>
          <p style={{ margin: 0, color: 'var(--ink-60)', fontSize: 15 }}>
            Add and publish client videos from <code>/admin</code> to fill the hall.
          </p>
        </div>
      ) : (
        testimonials.length > 0 && (
          <>
            <CorridorRoom
              ref={roomRef}
              testimonials={testimonials}
              accentColor={accent}
              isCompact={isCompact}
              activeView={activeView}
              initialFocusKey={lastSlotKey}
              onFocusChange={handleFocusChange}
              onOpenPlayer={(t, key, rect) => handleOpenPlayer(t, key, rect)}
              onReady={handleRoomReady}
            />

            {!roomReady && (
              <div className="ne-hall-loader" role="status" aria-live="polite">
                <div className="ne-hall-spinner" />
                <span>Preparing 3D frames…</span>
              </div>
            )}

            <div className={`ne-hall-veil ${veilOpen ? 'is-open' : ''}`} aria-hidden="true" />

            {viewMode === 'gallery' && !playerState && (
              <>
                <div
                  className={`ne-arrows ${roomReady ? 'ne-rise' : ''}`}
                  style={{ animationDelay: roomReady ? '490ms' : '0ms' }}
                >
                  <button
                    type="button"
                    className="ne-arrow-btn"
                    onClick={() => roomRef.current?.stepSlot(1)}
                    aria-label="Previous testimonial frame"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="ne-arrow-btn"
                    onClick={() => roomRef.current?.stepSlot(-1)}
                    aria-label="Next testimonial frame"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>

                <div className="ne-caption">
                  <p className="ne-kicker ne-mask-line">
                    <span
                      className={roomReady ? 'ne-rise' : ''}
                      style={{ animationDelay: '250ms' }}
                    >
                      WHAT OUR CLIENTS SAY
                    </span>
                  </p>
                  <h1 className="ne-headline ne-mask-line">
                    <span
                      className={roomReady ? 'ne-rise' : ''}
                      style={{ animationDelay: '310ms' }}
                    >
                      CLIENT <span className="ne-headline-line2">LOVE</span>
                    </span>
                  </h1>
                  <span className="ne-mask-line">
                    <button
                      type="button"
                      className={`ne-watch-all ${roomReady ? 'ne-rise' : ''}`}
                      style={{ animationDelay: '370ms' }}
                      onClick={() => setViewMode('list')}
                    >
                      WATCH THEM ALL →
                    </button>
                  </span>
                </div>
              </>
            )}

            {viewMode === 'list' && !playerState && (
              <ListView
                testimonials={testimonials}
                onSelect={(item, rect) => {
                  const idx = testimonials.findIndex((t) => t.id === item.id);
                  const matchingKey = idx >= 0 ? `outer-${idx}` : lastSlotKey;
                  handleOpenPlayer(item, matchingKey, rect);
                }}
              />
            )}

            {!playerState && (
              <div
                className={`ne-bottom-right ${roomReady ? 'ne-rise' : ''}`}
                style={{ animationDelay: roomReady ? '430ms' : '0ms' }}
              >
                {viewMode === 'gallery' && (
                  <p className="ne-hint-lines">
                    SCROLL OR DRAG TO WALK ROUND
                    <br />
                    CLICK ANY FRAME TO WATCH
                  </p>
                )}
                <div className="ne-mode-toggle" role="group" aria-label="Gallery view mode">
                  <button
                    type="button"
                    className={`ne-mode-btn ${viewMode === 'gallery' ? 'is-active' : ''}`}
                    onClick={() => setViewMode('gallery')}
                    aria-pressed={viewMode === 'gallery'}
                  >
                    GALLERY
                  </button>
                  <button
                    type="button"
                    className={`ne-mode-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                    onClick={() => setViewMode('list')}
                    aria-pressed={viewMode === 'list'}
                  >
                    LIST
                  </button>
                </div>
              </div>
            )}

            {playerState && (
              <TestimonialPlayer
                testimonial={playerState.item}
                allTestimonials={testimonials}
                flyerRect={playerState.flyerRect}
                autoplayOnOpen={autoplayOnOpen}
                onClose={handleClosePlayer}
                onSwitch={(next, rect) => handleOpenPlayer(next, lastSlotKey, rect)}
                rootElement={rootRef.current}
              />
            )}
          </>
        )
      )}
    </div>
  );
}
