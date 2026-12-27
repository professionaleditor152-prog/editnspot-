export function sanitizePlainText(input: unknown, maxLen = 500): string {
  return String(input ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

/** Allow basic inline emphasis/paragraph formatting while stripping script/event vectors. */
export function sanitizeRichHtml(input: string): string {
  const clean = String(input ?? '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '')
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son\w+\s*=\s*(['"]).*?\1/gi, '')
    .replace(/\son\w+\s*=\s*[^\s>]+/gi, '')
    .replace(/javascript:/gi, '');
  return clean.trim();
}

export interface ResizedImageResult {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  sizeBytes: number;
  fileName: string;
}

export interface CropRect {
  aspectRatio: number; // e.g., 3/4, 16/9, 1, 4/3
  zoom?: number;
  offsetX?: number; // -1 to 1
  offsetY?: number; // -1 to 1
}

export async function resizeImageToWebP(
  file: File,
  options: { maxWidth?: number; maxHeight?: number; quality?: number; crop?: CropRect } = {}
): Promise<ResizedImageResult> {
  const maxWidth = options.maxWidth ?? 1280;
  const maxHeight = options.maxHeight ?? 1280;
  const quality = options.quality ?? 0.86;

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not decode image file.'));
      el.src = objectUrl;
    });

    let sx = 0;
    let sy = 0;
    let sw = img.naturalWidth;
    let sh = img.naturalHeight;

    if (options.crop) {
      const targetAr = options.crop.aspectRatio;
      const srcAr = sw / Math.max(1, sh);
      if (srcAr > targetAr) {
        sh = img.naturalHeight;
        sw = Math.round(sh * targetAr);
      } else {
        sw = img.naturalWidth;
        sh = Math.round(sw / targetAr);
      }
      const zoom = Math.max(1, options.crop.zoom ?? 1);
      sw = Math.max(1, Math.round(sw / zoom));
      sh = Math.max(1, Math.round(sh / zoom));
      const freeX = Math.max(0, img.naturalWidth - sw);
      const freeY = Math.max(0, img.naturalHeight - sh);
      const nx = ((options.crop.offsetX ?? 0) + 1) / 2;
      const ny = ((options.crop.offsetY ?? 0) + 1) / 2;
      sx = Math.round(freeX * Math.max(0, Math.min(1, nx)));
      sy = Math.round(freeY * Math.max(0, Math.min(1, ny)));
    }

    const scale = Math.min(1, maxWidth / sw, maxHeight / sh);
    const outW = Math.max(1, Math.round(sw * scale));
    const outH = Math.max(1, Math.round(sh * scale));

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error('Failed to encode WebP image.'))),
        'image/webp',
        quality
      );
    });

    const dataUrl = canvas.toDataURL('image/webp', quality);
    const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';

    return {
      blob,
      dataUrl,
      width: outW,
      height: outH,
      sizeBytes: blob.size,
      fileName: `${baseName}.webp`,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function extractVideoFrame(
  srcOrFile: string | File,
  seekSeconds = 1
): Promise<{ blob: Blob; dataUrl: string; duration: number }> {
  const isFile = srcOrFile instanceof File;
  const srcUrl = isFile ? URL.createObjectURL(srcOrFile) : srcOrFile;

  try {
    return await new Promise((resolve, reject) => {
      const video = document.createElement('video');
      video.crossOrigin = 'anonymous';
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';

      const timer = window.setTimeout(() => {
        reject(new Error('Timed out reading video frame.'));
      }, 1500);

      video.onloadedmetadata = () => {
        const dur = Number.isFinite(video.duration) ? video.duration : 0;
        const target = Math.min(Math.max(0.1, seekSeconds), Math.max(0.1, dur - 0.1));
        video.currentTime = target;
      };

      video.onseeked = () => {
        window.clearTimeout(timer);
        try {
          const w = video.videoWidth || 720;
          const h = video.videoHeight || 1280;
          const scale = Math.min(1, 720 / Math.max(w, h));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(w * scale));
          canvas.height = Math.max(1, Math.round(h * scale));
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error('Canvas unavailable');
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(
            (blob) => {
              if (!blob) return reject(new Error('Frame encode failed'));
              resolve({
                blob,
                dataUrl: canvas.toDataURL('image/webp', 0.85),
                duration: Number.isFinite(video.duration) ? Math.round(video.duration) : 0,
              });
            },
            'image/webp',
            0.85
          );
        } catch (e) {
          reject(e);
        }
      };

      video.onerror = () => {
        window.clearTimeout(timer);
        reject(new Error('Unable to load video for thumbnail extraction.'));
      };

      video.src = srcUrl;
    });
  } finally {
    if (isFile) URL.revokeObjectURL(srcUrl);
  }
}

export function exportRowsToCsv(rows: Record<string, unknown>[], filename: string): void {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const esc = (val: unknown) => {
    const s = String(val ?? '').replace(/"/g, '""');
    return `"${s}"`;
  };
  const csv = [headers.join(','), ...rows.map((r) => headers.map((h) => esc(r[h])).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}
