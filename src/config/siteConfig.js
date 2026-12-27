const FALLBACK_SITE_URL = 'https://www.naveenvideoeditor.com';

function readEnv(key) {
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key] !== undefined) {
    return import.meta.env[key];
  }
  if (typeof process !== 'undefined' && process.env && process.env[key] !== undefined) {
    return process.env[key];
  }
  return '';
}

function cleanOrigin(raw) {
  const value = String(raw || FALLBACK_SITE_URL).trim();
  try {
    const parsed = new URL(value.startsWith('http') ? value : `https://${value}`);
    return parsed.origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export const SITE_URL = cleanOrigin(readEnv('VITE_SITE_URL') || readEnv('SITE_URL'));

export const LIVE_HOSTNAME = (() => {
  try {
    return new URL(SITE_URL).hostname.toLowerCase();
  } catch {
    return 'www.naveenvideoeditor.com';
  }
})();

export const ALLOW_INDEXING_BUILD =
  String(readEnv('VITE_ALLOW_INDEXING') || readEnv('ALLOW_INDEXING')).toLowerCase() === 'true';

/**
 * Strip trailing slash internally so React Router matching & lookup keys stay consistent.
 */
export function normalizeRouteKey(pathname) {
  if (!pathname || pathname === '/') return '/';
  const cleaned = String(pathname).split('?')[0].split('#')[0].replace(/\/+$/, '').toLowerCase();
  return cleaned || '/';
}

/**
 * Convert internal path to clean trailing-slash subfolder URL used in canonicals, links & sitemap.
 */
export function toSubfolderPath(pathname) {
  const key = normalizeRouteKey(pathname);
  if (key === '/') return '/';
  return `${key}/`;
}

export function canonicalForPath(pathname) {
  return `${SITE_URL}${toSubfolderPath(pathname)}`;
}

/**
 * Allow indexing only when explicitly enabled for the verified live host and never on /admin or 404.
 */
export function isIndexableRoute(pathname, runtimeHostname) {
  const key = normalizeRouteKey(pathname);
  if (key === '/404' || key === '/admin' || key.startsWith('/admin/')) {
    return false;
  }
  if (!ALLOW_INDEXING_BUILD) {
    return false;
  }
  if (runtimeHostname) {
    const host = String(runtimeHostname).toLowerCase();
    const bareLive = LIVE_HOSTNAME.replace(/^www\./, '');
    if (host !== LIVE_HOSTNAME && host !== bareLive) {
      return false;
    }
  }
  return true;
}

export function getRobotsContent(pathname, { forceNoindex = false, runtimeHostname = '' } = {}) {
  if (forceNoindex || !isIndexableRoute(pathname, runtimeHostname)) {
    return 'noindex, nofollow';
  }
  return 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
}
