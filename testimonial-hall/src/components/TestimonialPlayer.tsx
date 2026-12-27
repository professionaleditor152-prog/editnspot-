import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import VideoPlayer from '../cms/VideoPlayer';
import {
  buildVimeoEmbedUrl,
  buildYouTubeEmbedUrl,
  formatTime,
} from '../lib/video';
import type { FlyerRect, Testimonial } from '../types/testimonial';

interface TestimonialPlayerProps {
  testimonial: Testimonial;
  allTestimonials: Testimonial[];
  flyerRect: FlyerRect | null;
  autoplayOnOpen: boolean;
  onClose: () => void;
  onSwitch: (next: Testimonial, flyerRect: FlyerRect | null) => void;
  rootElement: HTMLElement | null;
}

export default function TestimonialPlayer({
  testimonial,
  allTestimonials,
  flyerRect,
  autoplayOnOpen,
  onClose,
  onSwitch,
  rootElement,
}: TestimonialPlayerProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const mediaFrameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const backBtnRef = useRef<HTMLButtonElement | null>(null);

  const [overlayVisible, setOverlayVisible] = useState(false);
  const [mediaRevealed, setMediaRevealed] = useState(false);
  const [detailsVisible, setDetailsVisible] = useState(false);

  const [isPlaying, setIsPlaying] = useState(autoplayOnOpen);
  const [isMuted, setIsMuted] = useState(autoplayOnOpen);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const isNativeVideo = testimonial.video_type === 'upload' || testimonial.video_type === 'url';
  const ytUrl =
    testimonial.video_type === 'youtube'
      ? buildYouTubeEmbedUrl(testimonial.video_url, autoplayOnOpen)
      : null;
  const vimeoUrl =
    testimonial.video_type === 'vimeo'
      ? buildVimeoEmbedUrl(testimonial.video_url, autoplayOnOpen)
      : null;

  const moreItems = useMemo(() => {
    if (allTestimonials.length <= 1) return [];
    const idx = allTestimonials.findIndex((t) => t.id === testimonial.id);
    const out: Testimonial[] = [];
    for (let offset = 1; offset <= Math.min(3, allTestimonials.length - 1); offset++) {
      out.push(allTestimonials[(Math.max(0, idx) + offset) % allTestimonials.length]);
    }
    return out;
  }, [allTestimonials, testimonial.id]);

  // Reset playback state when switching testimonials
  useEffect(() => {
    setIsPlaying(autoplayOnOpen);
    setIsMuted(autoplayOnOpen);
    setCurrentTime(0);
    setDuration(0);
  }, [testimonial.id, autoplayOnOpen]);

  // Overlay fade, WAAPI flyer animation (300ms), and 1000ms details fade-in
  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    setOverlayVisible(true);

    if (reducedMotion) {
      setMediaRevealed(true);
      setDetailsVisible(true);
      return undefined;
    }

    setMediaRevealed(false);
    setDetailsVisible(false);

    const detailsTimer = window.setTimeout(() => {
      setDetailsVisible(true);
    }, 1000);

    let flyerEl: HTMLImageElement | null = null;
    let flyerAnim: Animation | null = null;
    let revealFallbackTimer = 0;

    const rafId = requestAnimationFrame(() => {
      const targetEl = mediaFrameRef.current;
      if (!flyerRect || !targetEl || !rootElement) {
        setMediaRevealed(true);
        return;
      }

      const dest = targetEl.getBoundingClientRect();
      if (!dest.width || !dest.height) {
        setMediaRevealed(true);
        return;
      }

      const hostParent = rootElement;
      const hostRect = hostParent.getBoundingClientRect();
      const startLeft = flyerRect.left - hostRect.left;
      const startTop = flyerRect.top - hostRect.top;
      const destLeft = dest.left - hostRect.left;
      const destTop = dest.top - hostRect.top;

      flyerEl = document.createElement('img');
      flyerEl.src = testimonial.thumbnail_url;
      flyerEl.alt = '';
      flyerEl.className = 'ne-flyer';
      flyerEl.style.position = 'absolute';
      flyerEl.style.left = `${startLeft}px`;
      flyerEl.style.top = `${startTop}px`;
      flyerEl.style.width = `${flyerRect.width}px`;
      flyerEl.style.height = `${flyerRect.height}px`;
      hostParent.appendChild(flyerEl);

      const dx = destLeft - startLeft;
      const dy = destTop - startTop;
      const sx = dest.width / Math.max(1, flyerRect.width);
      const sy = dest.height / Math.max(1, flyerRect.height);

      if (typeof flyerEl.animate === 'function') {
        flyerAnim = flyerEl.animate(
          [
            { transform: 'translate3d(0px, 0px, 0px) scale(1, 1)' },
            { transform: `translate3d(${dx}px, ${dy}px, 0px) scale(${sx}, ${sy})` },
          ],
          {
            duration: 300,
            easing: 'cubic-bezier(0.25, 0.75, 0.25, 1)',
            fill: 'forwards',
          }
        );

        flyerAnim.onfinish = () => {
          setMediaRevealed(true);
          flyerEl?.remove();
          flyerEl = null;
        };
      } else {
        setMediaRevealed(true);
        flyerEl.remove();
        flyerEl = null;
      }

      revealFallbackTimer = window.setTimeout(() => {
        setMediaRevealed(true);
        flyerEl?.remove();
        flyerEl = null;
      }, 360);
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(detailsTimer);
      window.clearTimeout(revealFallbackTimer);
      flyerAnim?.cancel();
      flyerEl?.remove();
    };
  }, [testimonial.id, testimonial.thumbnail_url, flyerRect, rootElement]);

  // Focus trap + Esc key closes player
  useEffect(() => {
    const prevActive = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      backBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input, iframe, video, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active =
          (overlayRef.current.getRootNode() as Document | ShadowRoot).activeElement ||
          document.activeElement;
        if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      // Pause & unload video on close
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.removeAttribute('src');
        videoRef.current.load();
      }
      prevActive?.focus?.();
    };
  }, [onClose]);

  const sendIframeCmd = useCallback(
    (ytFunc: string, vimeoMethod: string, vimeoVal?: unknown) => {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      if (ytUrl) {
        win.postMessage(
          JSON.stringify({ event: 'command', func: ytFunc, args: vimeoVal !== undefined ? [vimeoVal] : [] }),
          '*'
        );
      } else if (vimeoUrl) {
        win.postMessage(
          JSON.stringify(
            vimeoVal !== undefined
              ? { method: vimeoMethod, value: vimeoVal }
              : { method: vimeoMethod }
          ),
          '*'
        );
      }
    },
    [ytUrl, vimeoUrl]
  );

  const togglePlay = () => {
    if (isNativeVideo && videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    if (isPlaying) {
      sendIframeCmd('pauseVideo', 'pause');
      setIsPlaying(false);
    } else {
      sendIframeCmd('playVideo', 'play');
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (isNativeVideo && videoRef.current) {
      videoRef.current.muted = nextMuted;
      return;
    }
    sendIframeCmd(nextMuted ? 'mute' : 'unMute', 'setVolume', nextMuted ? 0 : 1);
  };

  const handleScrub = (val: number) => {
    setCurrentTime(val);
    if (isNativeVideo && videoRef.current) {
      videoRef.current.currentTime = val;
    } else if (ytUrl) {
      sendIframeCmd('seekTo', 'setCurrentTime', val);
    } else if (vimeoUrl) {
      sendIframeCmd('seekTo', 'setCurrentTime', val);
    }
  };

  const handleFullscreen = () => {
    const el = mediaFrameRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      el.requestFullscreen?.().catch(() => {});
    }
  };

  return (
    <div
      ref={overlayRef}
      className={`ne-player-overlay ${overlayVisible ? 'is-visible' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${testimonial.client_name} testimonial player`}
    >
      <div className="ne-player-inner">
        <div className="ne-player-media-col">
          <div className="ne-player-mat">
            <div ref={mediaFrameRef} className="ne-player-frame">
              <div className={`ne-player-media-surface ${mediaRevealed ? 'is-revealed' : ''}`}>
                {testimonial.video_id ? (
                  <VideoPlayer
                    videoId={testimonial.video_id}
                    fallbackUrl={testimonial.video_url}
                    posterUrl={testimonial.thumbnail_url}
                    title={`${testimonial.client_name} testimonial`}
                    config={{
                      ...(testimonial.player_config || {}),
                      aspectRatio: '3:4',
                      borderRadius: 0,
                      borderWidth: 0,
                      autoplay: autoplayOnOpen || Boolean(testimonial.player_config?.autoplay),
                    }}
                    lazy={false}
                    style={{ width: '100%', height: '100%' }}
                    onPlayStateChange={(p) => setIsPlaying(p)}
                  />
                ) : isNativeVideo ? (
                  <>
                    <video
                      ref={videoRef}
                      key={testimonial.video_url}
                      src={testimonial.video_url}
                      poster={testimonial.thumbnail_url}
                      playsInline
                      preload="metadata"
                      autoPlay={autoplayOnOpen}
                      muted={isMuted}
                      className="ne-player-video"
                      onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
                      onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                    />
                    {!isPlaying && (
                      <button
                        type="button"
                        className="ne-player-big-play"
                        onClick={togglePlay}
                        aria-label="Play testimonial video"
                      >
                        <span className="ne-player-big-play-circle">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="7,4 20,12 7,20" />
                          </svg>
                        </span>
                      </button>
                    )}
                  </>
                ) : ytUrl || vimeoUrl ? (
                  <>
                    <iframe
                      ref={iframeRef}
                      key={ytUrl || vimeoUrl}
                      src={(ytUrl || vimeoUrl) ?? undefined}
                      title={`${testimonial.client_name} video testimonial`}
                      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="ne-player-iframe"
                    />
                    {!isPlaying && !autoplayOnOpen && (
                      <button
                        type="button"
                        className="ne-player-big-play"
                        onClick={togglePlay}
                        aria-label="Play testimonial video"
                      >
                        <span className="ne-player-big-play-circle">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="7,4 20,12 7,20" />
                          </svg>
                        </span>
                      </button>
                    )}
                  </>
                ) : null}
              </div>
            </div>
          </div>

          {!testimonial.video_id && (
          <div className="ne-controls">
            <button
              type="button"
              className="ne-ctrl-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? 'PAUSE' : 'PLAY'}
            </button>

            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={(e) => handleScrub(Number(e.target.value))}
              className="ne-scrub"
              aria-label="Scrub video timeline"
            />

            <span className="ne-time-label">
              {formatTime(currentTime)}
              {duration > 0 ? ` / ${formatTime(duration)}` : ''}
            </span>

            <button
              type="button"
              className="ne-ctrl-btn"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            >
              {isMuted ? 'UNMUTE' : 'MUTE'}
            </button>

            <button
              type="button"
              className="ne-ctrl-btn"
              onClick={handleFullscreen}
              aria-label="Toggle fullscreen"
            >
              FULL
            </button>
          </div>
          )}
        </div>

        <div className={`ne-player-details ${detailsVisible ? 'is-visible' : ''}`}>
          <button
            ref={backBtnRef}
            type="button"
            className="ne-back-hall-btn"
            onClick={onClose}
          >
            <span aria-hidden="true">←</span>
            <span>Back to hall</span>
          </button>

          <h2 className="ne-player-name">{testimonial.client_name}</h2>
          <p className="ne-player-role">
            {[testimonial.client_role, testimonial.brand].filter(Boolean).join(' · ') ||
              'Client Testimonial'}
          </p>

          {testimonial.quote && <p className="ne-player-quote">“{testimonial.quote}”</p>}

          <div className="ne-player-meta">
            {testimonial.year || new Date().getFullYear()} · TESTIMONIAL
          </div>
        </div>
      </div>

      {moreItems.length > 0 && (
        <div className={`ne-more-band ${detailsVisible ? 'is-visible' : ''}`}>
          <div className="ne-more-inner">
            <h3 className="ne-more-title">MORE TESTIMONIALS</h3>
            <div className="ne-more-grid">
              {moreItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="ne-card-btn"
                  onClick={(e) => {
                    const imgEl = e.currentTarget.querySelector('img');
                    const rect = imgEl ? imgEl.getBoundingClientRect() : null;
                    onSwitch(
                      item,
                      rect
                        ? {
                            left: rect.left,
                            top: rect.top,
                            width: rect.width,
                            height: rect.height,
                          }
                        : null
                    );
                  }}
                >
                  <div className="ne-card-mat">
                    <img src={item.thumbnail_url} alt={item.client_name} loading="lazy" />
                    <span className="ne-card-play" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="7,4 20,12 7,20" />
                      </svg>
                    </span>
                  </div>
                  <h4 className="ne-card-name">{item.client_name}</h4>
                  <p className="ne-card-brand">
                    {item.brand || item.client_role || 'Brand Partner'}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
