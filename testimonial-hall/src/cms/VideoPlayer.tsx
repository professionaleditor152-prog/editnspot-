import React, { useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULT_PLAYER_CONFIG } from './defaults';
import { getCachedSnapshot, subscribeCmsChanges } from './cmsStore';
import type { AspectRatio, PlayerConfig, VideoRecord } from './types';
import { loadWistiaPlayerScript, prefetchWistiaMedia } from './wistiaLoader';

const ASPECT_MAP: Record<AspectRatio, string> = {
  '16:9': '16 / 9',
  '9:16': '9 / 16',
  '1:1': '1 / 1',
  '3:4': '3 / 4',
};

const WISTIA_NUMERIC_ASPECT: Record<AspectRatio, string> = {
  '16:9': '1.7777777777777777',
  '9:16': '0.5625',
  '1:1': '1',
  '3:4': '0.75',
};

function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url);
    const h = u.hostname.replace(/^www\./, '').toLowerCase();
    if (h === 'youtu.be') return u.pathname.slice(1).split('/')[0] || null;
    if (h.includes('youtube')) {
      return u.searchParams.get('v') || u.pathname.split('/').filter(Boolean)[1] || null;
    }
  } catch {
    return null;
  }
  return null;
}

function getVimeoId(url: string): string | null {
  try {
    const u = new URL(url);
    if (!u.hostname.includes('vimeo.com')) return null;
    const parts = u.pathname.split('/').filter(Boolean);
    return parts.find((p) => /^\d{6,12}$/.test(p)) || null;
  } catch {
    return null;
  }
}

export interface VideoPlayerProps {
  videoId?: string | null;
  video?: VideoRecord | null;
  fallbackUrl?: string;
  posterUrl?: string;
  title?: string;
  config?: Partial<PlayerConfig>;
  lazy?: boolean;
  eagerMount?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onPlayStateChange?: (playing: boolean) => void;
}

export default function VideoPlayer({
  videoId,
  video: explicitVideo,
  fallbackUrl,
  posterUrl,
  title,
  config: overrideConfig,
  lazy = true,
  eagerMount = false,
  className = '',
  style,
  onPlayStateChange,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const nativeVideoRef = useRef<HTMLVideoElement>(null);

  const [tick, setTick] = useState(0);
  useEffect(() => subscribeCmsChanges(() => setTick((n) => n + 1)), []);

  const snap = useMemo(() => {
    void tick;
    return getCachedSnapshot();
  }, [tick]);

  const resolvedVideo = useMemo(() => {
    if (explicitVideo) return explicitVideo;
    if (!videoId) return null;
    return (
      snap.videos.find((v) => v.id === videoId || v.wistia_hashed_id === videoId) || null
    );
  }, [explicitVideo, videoId, snap.videos]);

  const cfg: PlayerConfig = useMemo(() => {
    const merged = {
      ...DEFAULT_PLAYER_CONFIG,
      ...(snap.site_settings?.global_player_config || {}),
      ...(resolvedVideo?.player_config || {}),
      ...(overrideConfig || {}),
    };
    return {
      ...merged,
      // Accessibility & browser policy: only mute automatically when autoplaying or explicitly muted via prop
      muted: merged.autoplay ? true : overrideConfig?.muted === true,
    };
  }, [snap.site_settings, resolvedVideo, overrideConfig]);

  const hashedId = resolvedVideo?.wistia_hashed_id || '';
  const isRealWistia = Boolean(
    hashedId && !hashedId.startsWith('demo_') && !hashedId.startsWith('local_')
  );

  const [inView, setInView] = useState(!lazy);
  const [activated, setActivated] = useState(Boolean(cfg.autoplay || (eagerMount && isRealWistia)));
  const [userTriggeredPlay, setUserTriggeredPlay] = useState(false);
  const [wistiaFailed, setWistiaFailed] = useState(false);
  const [playing, setPlaying] = useState(false);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const shouldAutoplay = Boolean(cfg.autoplay && !prefersReducedMotion);

  useEffect(() => {
    if (shouldAutoplay || (eagerMount && isRealWistia)) setActivated(true);
  }, [shouldAutoplay, eagerMount, isRealWistia]);

  useEffect(() => {
    if (!lazy || inView) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '180px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lazy, inView]);

  const localOrExternalUrl = resolvedVideo?.local_url || resolvedVideo?.external_url || fallbackUrl || '';
  const poster =
    resolvedVideo?.custom_thumbnail_url ||
    resolvedVideo?.thumbnail_url ||
    posterUrl ||
    '';
  const effectiveTitle = resolvedVideo?.title || title || 'Video Player';

  useEffect(() => {
    if (!inView || !isRealWistia) return;
    prefetchWistiaMedia(hashedId);
    if (!activated) return;
    let cancelled = false;
    loadWistiaPlayerScript().catch(() => {
      if (!cancelled) setWistiaFailed(true);
    });
    return () => {
      cancelled = true;
    };
  }, [inView, activated, isRealWistia, hashedId]);

  const ytId = localOrExternalUrl ? getYouTubeId(localOrExternalUrl) : null;
  const vimeoId = !ytId && localOrExternalUrl ? getVimeoId(localOrExternalUrl) : null;
  const isDirectVideo = !ytId && !vimeoId && Boolean(localOrExternalUrl);
  const useWistia = isRealWistia && !wistiaFailed;

  const boxStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    aspectRatio: ASPECT_MAP[cfg.aspectRatio] || '16 / 9',
    borderRadius: `${cfg.borderRadius ?? 16}px`,
    border: `${cfg.borderWidth ?? 1}px solid ${cfg.borderColor || 'rgba(232,197,71,0.28)'}`,
    overflow: 'hidden',
    backgroundColor: '#121016',
    ['--ne-player-accent' as string]: cfg.playerColor || '#E8C547',
    ...style,
  };

  const handleTriggerPlay = () => {
    setActivated(true);
    setUserTriggeredPlay(true);
    setPlaying(true);
    onPlayStateChange?.(true);
    window.setTimeout(() => {
      const v = nativeVideoRef.current;
      if (v) {
        v.muted = Boolean(shouldAutoplay || cfg.muted);
        if (!v.muted && v.volume < 0.05) v.volume = 1;
        v.play().catch(() => {});
      }
    }, 30);
  };

  if (resolvedVideo && (resolvedVideo.status === 'queued' || resolvedVideo.status === 'processing')) {
    return (
      <div ref={containerRef} className={`ne-video-player ${className}`} style={boxStyle} data-player-status={resolvedVideo.status}>
        {poster && (
          <img
            src={poster}
            alt={effectiveTitle}
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.45 }}
          />
        )}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            background: 'rgba(18,16,22,0.58)',
            color: '#F4F2EE',
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
          }}
        >
          <span
            style={{
              padding: '4px 10px',
              borderRadius: '999px',
              background: cfg.playerColor || '#E8C547',
              color: '#18151E',
              fontWeight: 600,
            }}
          >
            {resolvedVideo.status === 'queued' ? 'Wistia: Queued' : 'Wistia: Processing'}
          </span>
          <span>Transcoding video…</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`ne-video-player ${className}`}
      style={boxStyle}
      data-aspect={cfg.aspectRatio}
      data-player-color={cfg.playerColor}
      data-autoplay={String(shouldAutoplay)}
    >
      {(!activated || (!useWistia && !isDirectVideo && !ytId && !vimeoId)) && (
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#16131C',
          }}
        >
          {poster ? (
            <img
              src={poster}
              alt={effectiveTitle}
              loading={lazy ? 'lazy' : 'eager'}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <div style={{ color: 'rgba(244,242,238,0.5)', fontSize: '12px', padding: '16px', textAlign: 'center' }}>
              {effectiveTitle}
            </div>
          )}
          {cfg.bigPlayButton !== false && (localOrExternalUrl || isRealWistia) && (
            <button
              type="button"
              onClick={handleTriggerPlay}
              aria-label={`Play ${effectiveTitle}`}
              style={{
                position: 'absolute',
                width: '64px',
                height: '64px',
                borderRadius: '999px',
                border: '2px solid rgba(255,255,255,0.25)',
                background: cfg.playerColor || '#E8C547',
                color: '#16131C',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <polygon points="7,4 20,12 7,20" />
              </svg>
            </button>
          )}
        </div>
      )}

      {activated && inView && useWistia && (
        <div style={{ position: 'relative', width: '100%', height: '100%' }}>
          {poster && (
            <img
              src={poster}
              alt=""
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                zIndex: 0,
                pointerEvents: 'none',
              }}
            />
          )}
          {/* eslint-disable-next-line @typescript-eslint/ban-ts-comment */}
          {/* @ts-ignore custom web component wistia-player */}
          <wistia-player
            media-id={hashedId}
            aspect={WISTIA_NUMERIC_ASPECT[cfg.aspectRatio] || '1.7777777777777777'}
            player-color={cfg.playerColor}
            autoplay={shouldAutoplay || userTriggeredPlay ? 'true' : undefined}
            muted={shouldAutoplay || cfg.muted ? 'true' : undefined}
            end-video-behavior={cfg.loop || cfg.endBehavior === 'loop' ? 'loop' : cfg.endBehavior === 'thumbnail' ? 'reset' : 'pause'}
            play-bar-control={cfg.playbar === false ? 'false' : 'true'}
            big-play-button={cfg.bigPlayButton === false ? 'false' : 'true'}
            volume-control={cfg.volumeControl === false ? 'false' : 'true'}
            fullscreen-control={cfg.fullscreenControl === false ? 'false' : 'true'}
            playback-rate-control={cfg.playbackRateControl === false ? 'false' : 'true'}
            captions-on-by-default={cfg.captionsDefault ? 'true' : 'false'}
            controls-visible-on-load={cfg.controlsVisible === false ? 'false' : 'true'}
            style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%', display: 'block' }}
          />
        </div>
      )}

      {activated && inView && !useWistia && isDirectVideo && (
        <video
          ref={nativeVideoRef}
          src={localOrExternalUrl}
          poster={poster || undefined}
          controls={cfg.controlsVisible !== false}
          autoPlay={shouldAutoplay}
          muted={shouldAutoplay ? true : cfg.muted}
          loop={Boolean(cfg.loop || cfg.endBehavior === 'loop')}
          playsInline
          preload="metadata"
          controlsList={cfg.fullscreenControl === false ? 'nofullscreen' : undefined}
          onPlay={() => {
            setPlaying(true);
            onPlayStateChange?.(true);
          }}
          onPause={() => {
            setPlaying(false);
            onPlayStateChange?.(false);
          }}
          onEnded={() => {
            setPlaying(false);
            onPlayStateChange?.(false);
            if (cfg.endBehavior === 'thumbnail' && nativeVideoRef.current) {
              nativeVideoRef.current.load();
            }
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            backgroundColor: '#0C0B0F',
            display: 'block',
            accentColor: cfg.playerColor || '#E8C547',
          }}
        />
      )}

      {activated && inView && !useWistia && (ytId || vimeoId) && (
        <iframe
          src={
            ytId
              ? `https://www.youtube-nocookie.com/embed/${ytId}?rel=0&playsinline=1&autoplay=${shouldAutoplay ? 1 : 0}&mute=${shouldAutoplay ? 1 : 0}&loop=${cfg.loop ? 1 : 0}&controls=${cfg.controlsVisible === false ? 0 : 1}`
              : vimeoId
                ? `https://player.vimeo.com/video/${vimeoId}?dnt=1&playsinline=1&autoplay=${shouldAutoplay ? 1 : 0}&muted=${shouldAutoplay ? 1 : 0}&loop=${cfg.loop ? 1 : 0}&color=${encodeURIComponent(cfg.playerColor.replace('#', ''))}`
                : ''
          }
          title={effectiveTitle}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
        />
      )}

      {activated && playing === false && cfg.bigPlayButton === false && isDirectVideo && (
        <span className="sr-only">{effectiveTitle}</span>
      )}
    </div>
  );
}
