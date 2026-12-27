let scriptPromise: Promise<void> | null = null;
const prefetchedMediaIds = new Set<string>();

export function prefetchWistiaMedia(hashedId?: string | null): void {
  if (typeof window === 'undefined') return;
  loadWistiaPlayerScript().catch(() => {});
  const clean = String(hashedId || '').trim();
  if (!clean || clean.startsWith('demo_') || clean.startsWith('local_') || prefetchedMediaIds.has(clean)) {
    return;
  }
  prefetchedMediaIds.add(clean);
  // Warm metadata + swatch in browser cache so playback starts instantaneously on click
  fetch(`https://fast.wistia.net/embed/medias/${encodeURIComponent(clean)}.json`, {
    mode: 'cors',
    credentials: 'omit',
  }).catch(() => {});
}

export function loadWistiaPlayerScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.customElements?.get('wistia-player')) {
    return Promise.resolve();
  }
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector('script[data-wistia-player="true"]');
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Wistia script failed')), { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://fast.wistia.com/player.js';
    script.async = true;
    script.setAttribute('data-wistia-player', 'true');
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Wistia player script.'));
    document.head.appendChild(script);
  }).catch((err) => {
    scriptPromise = null;
    throw err;
  });

  return scriptPromise;
}

export function buildWistiaEmbedSnippet(
  hashedId: string,
  opts: {
    aspectRatio?: string;
    playerColor?: string;
    autoplay?: boolean;
    loop?: boolean;
    controlsVisible?: boolean;
  } = {}
): string {
  const aspectMap: Record<string, string> = {
    '16:9': '1.7777777777777777',
    '9:16': '0.5625',
    '1:1': '1',
    '3:4': '0.75',
  };
  const aspect = aspectMap[opts.aspectRatio || '16:9'] || '1.7777777777777777';
  const swatch = opts.playerColor ? ` player-color="${opts.playerColor}"` : '';
  const auto = opts.autoplay ? ' autoplay muted' : '';
  const end = opts.loop ? ' end-video-behavior="loop"' : '';
  const controls = opts.controlsVisible === false ? ' controls-visible-on-load="false"' : '';

  return `<script src="https://fast.wistia.com/player.js" async></script>\n<wistia-player media-id="${hashedId}" aspect="${aspect}"${swatch}${auto}${end}${controls}></wistia-player>`;
}
