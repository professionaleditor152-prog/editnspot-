import type { Testimonial } from '../types/testimonial';

export function renderTestimonialLabelCanvas(
  testimonial: Pick<Testimonial, 'client_name' | 'client_role' | 'brand' | 'year'>,
  targetCanvas?: HTMLCanvasElement
): HTMLCanvasElement {
  const canvas = targetCanvas || document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 260;

  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  ctx.clearRect(0, 0, 640, 260);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';

  const name = testimonial.client_name || 'Client';
  const sub = testimonial.brand || testimonial.client_role || 'Brand Partner';
  const metaYear = testimonial.year ? String(testimonial.year) : String(new Date().getFullYear());

  ctx.fillStyle = '#F2ECE2';
  ctx.font = '500 58px "Newsreader", Georgia, serif';
  ctx.fillText(truncateCanvasText(ctx, name, 580), 30, 82);

  ctx.fillStyle = '#F2ECE2';
  ctx.font = 'italic 400 54px "Newsreader", Georgia, serif';
  ctx.fillText(truncateCanvasText(ctx, sub, 580), 30, 150);

  ctx.fillStyle = 'rgba(242, 236, 226, 0.7)';
  ctx.font = '400 30px "DM Mono", monospace';
  ctx.fillText(`${metaYear} · TESTIMONIAL`, 30, 215);

  return canvas;
}

function truncateCanvasText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 1 && ctx.measureText(`${out}…`).width > maxWidth) {
    out = out.slice(0, -1);
  }
  return `${out}…`;
}
