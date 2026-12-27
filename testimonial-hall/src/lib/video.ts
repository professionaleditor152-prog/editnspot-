import type { VideoType } from '../types/testimonial';

const BARE_YT_ID = /^[A-Za-z0-9_-]{11}$/;

export function getYouTubeId(input: string): string | null {
  const trimmed = (input || '').trim();
  if (!trimmed) return null;
  if (BARE_YT_ID.test(trimmed)) return trimmed;

  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && BARE_YT_ID.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const v = url.searchParams.get('v');
      if (v && BARE_YT_ID.test(v)) return v;
      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && ['shorts', 'embed', 'live', 'v'].includes(parts[0])) {
        return BARE_YT_ID.test(parts[1]) ? parts[1] : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function getVimeoId(input: string): string | null {
  const trimmed = (input || '').trim();
  if (!trimmed) return null;
  if (/^\d{6,12}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const parts = url.pathname.split('/').filter(Boolean);
      for (let i = parts.length - 1; i >= 0; i--) {
        if (/^\d{6,12}$/.test(parts[i])) return parts[i];
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function getYouTubeThumbUrl(input: string): string | null {
  const id = getYouTubeId(input);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

export function buildYouTubeEmbedUrl(input: string, autoplayMuted: boolean): string | null {
  const id = getYouTubeId(input);
  if (!id) return null;
  const params = new URLSearchParams({
    enablejsapi: '1',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    autoplay: autoplayMuted ? '1' : '0',
    mute: autoplayMuted ? '1' : '0',
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

export function buildVimeoEmbedUrl(input: string, autoplayMuted: boolean): string | null {
  const id = getVimeoId(input);
  if (!id) return null;
  const params = new URLSearchParams({
    api: '1',
    dnt: '1',
    playsinline: '1',
    autoplay: autoplayMuted ? '1' : '0',
    muted: autoplayMuted ? '1' : '0',
  });
  return `https://player.vimeo.com/video/${id}?${params.toString()}`;
}

export function detectVideoType(url: string, fallback: VideoType = 'url'): VideoType {
  if (getYouTubeId(url)) return 'youtube';
  if (getVimeoId(url)) return 'vimeo';
  return fallback;
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export async function captureFrameFromVideo(
  videoUrl: string,
  seekSeconds: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';

    const cleanup = () => {
      video.removeAttribute('src');
      video.load();
    };

    video.onloadedmetadata = () => {
      const target = Math.max(0, Math.min(seekSeconds, Math.max(0, video.duration - 0.1)));
      video.currentTime = target;
    };

    video.onseeked = () => {
      try {
        const vw = video.videoWidth || 600;
        const vh = video.videoHeight || 800;
        const targetRatio = 3 / 4;
        const srcRatio = vw / vh;
        let sx = 0;
        let sy = 0;
        let sw = vw;
        let sh = vh;
        if (srcRatio > targetRatio) {
          sw = vh * targetRatio;
          sx = (vw - sw) / 2;
        } else {
          sh = vw / targetRatio;
          sy = (vh - sh) / 2;
        }

        const canvas = document.createElement('canvas');
        canvas.width = 600;
        canvas.height = 800;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');
        ctx.drawImage(video, sx, sy, sw, sh, 0, 0, 600, 800);
        canvas.toBlob(
          (blob) => {
            cleanup();
            if (blob) resolve(blob);
            else reject(new Error('Could not export video frame.'));
          },
          'image/jpeg',
          0.9
        );
      } catch (err) {
        cleanup();
        reject(err instanceof Error ? err : new Error('Frame capture blocked by CORS.'));
      }
    };

    video.onerror = () => {
      cleanup();
      reject(new Error('Unable to load video for frame capture.'));
    };

    video.src = videoUrl;
  });
}

export async function cropImageFileTo3x4(
  fileOrUrl: File | string,
  offsetX = 0.5,
  offsetY = 0.5,
  zoom = 1
): Promise<Blob> {
  const src = typeof fileOrUrl === 'string' ? fileOrUrl : URL.createObjectURL(fileOrUrl);
  const revoke = typeof fileOrUrl !== 'string';

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const iw = img.naturalWidth || 600;
        const ih = img.naturalHeight || 800;
        const targetRatio = 3 / 4;
        const imgRatio = iw / ih;

        let cropW = iw;
        let cropH = ih;
        if (imgRatio > targetRatio) {
          cropH = ih / Math.max(1, zoom);
          cropW = cropH * targetRatio;
        } else {
          cropW = iw / Math.max(1, zoom);
          cropH = cropW / targetRatio;
        }

        const sx = Math.max(0, Math.min(iw - cropW, (iw - cropW) * offsetX));
        const sy = Math.max(0, Math.min(ih - cropH, (ih - cropH) * offsetY));

        const canvas = document.createElement('canvas');
        canvas.width = 600;
        canvas.height = 800;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');
        ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, 600, 800);
        canvas.toBlob(
          (blob) => {
            if (revoke) URL.revokeObjectURL(src);
            if (blob) resolve(blob);
            else reject(new Error('Failed to crop image.'));
          },
          'image/jpeg',
          0.92
        );
      } catch (err) {
        if (revoke) URL.revokeObjectURL(src);
        reject(err instanceof Error ? err : new Error('Crop failed.'));
      }
    };
    img.onerror = () => {
      if (revoke) URL.revokeObjectURL(src);
      reject(new Error('Could not load image for cropping.'));
    };
    img.src = src;
  });
}
