const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Oswald:wght@500;600&display=swap';

export function ensureFontsLoaded(): Promise<void> {
  if (typeof document === 'undefined') return Promise.resolve();

  const existing = document.querySelector<HTMLLinkElement>(
    'link[data-ne-testimonials-fonts="true"], link[href*="family=Oswald"]'
  );

  if (!existing) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = GOOGLE_FONTS_URL;
    link.setAttribute('data-ne-testimonials-fonts', 'true');
    document.head.appendChild(link);
  }

  if (document.fonts && document.fonts.ready) {
    return document.fonts.ready.then(() => undefined).catch(() => undefined);
  }
  return Promise.resolve();
}
