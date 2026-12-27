const BARE_YT_ID = /^[A-Za-z0-9_-]{11}$/;

export function getYouTubeId(input) {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (BARE_YT_ID.test(trimmed)) {
    return trimmed;
  }

  try {
    const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const url = new URL(withProto);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && BARE_YT_ID.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = url.searchParams.get('v');
      if (vParam && BARE_YT_ID.test(vParam)) return vParam;

      const parts = url.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && ['shorts', 'embed', 'live', 'v'].includes(parts[0])) {
        const candidate = parts[1];
        return BARE_YT_ID.test(candidate) ? candidate : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function isMp4(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (/^data:video\/mp4/i.test(trimmed)) return true;
  try {
    const parsed = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    const path = parsed.pathname.toLowerCase();
    if (path.endsWith('.mp4') || path.endsWith('.webm') || path.endsWith('.mov')) return true;
    if (
      parsed.hostname.includes('firebasestorage.googleapis.com') &&
      decodeURIComponent(path).toLowerCase().includes('.mp4')
    ) {
      return true;
    }
  } catch {
    return /\.mp4(\?|$)/i.test(trimmed);
  }
  return false;
}

export function isValidVideoLink(url) {
  if (!url || !url.trim()) return true;
  return Boolean(getYouTubeId(url) || isMp4(url));
}

export function isPlayableVideo(url) {
  return Boolean(getYouTubeId(url) || isMp4(url));
}

export function thumbOf(url) {
  const id = getYouTubeId(url);
  if (id) {
    return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  }
  return null;
}

export function embedUrl(url) {
  const id = getYouTubeId(url);
  if (!id) return null;
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
}

export function placeholderThumb(label = 'Add video link', shape = 'wide') {
  const safe = String(label)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const dims =
    shape === 'vertical'
      ? { w: 360, h: 640, cy: 290, ty: 352 }
      : shape === 'square'
        ? { w: 400, h: 400, cy: 175, ty: 235 }
        : { w: 640, h: 360, cy: 154, ty: 216 };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${dims.w}" height="${dims.h}" viewBox="0 0 ${dims.w} ${dims.h}">
    <defs>
      <radialGradient id="g" cx="50%" cy="45%" r="65%">
        <stop offset="0%" stop-color="#221c0c"/>
        <stop offset="100%" stop-color="#0d0d0d"/>
      </radialGradient>
    </defs>
    <rect width="${dims.w}" height="${dims.h}" fill="url(#g)"/>
    <rect x="14" y="14" width="${dims.w - 28}" height="${dims.h - 28}" rx="18" fill="none" stroke="rgba(201,162,39,0.28)" stroke-width="2"/>
    <circle cx="${dims.w / 2}" cy="${dims.cy}" r="28" fill="rgba(201,162,39,0.12)" stroke="#c9a227" stroke-width="1.5"/>
    <polygon points="${dims.w / 2 - 7},${dims.cy - 12} ${dims.w / 2 - 7},${dims.cy + 12} ${dims.w / 2 + 13},${dims.cy}" fill="#e8c547"/>
    <text x="${dims.w / 2}" y="${dims.ty}" text-anchor="middle" fill="#e8c547" font-family="Inter, system-ui, sans-serif" font-size="18" font-weight="600" letter-spacing="1">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
