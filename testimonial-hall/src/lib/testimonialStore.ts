import {
  loadCmsSnapshot,
  subscribeCmsChanges,
  uploadVideoToWistia,
  uploadWebPImage,
} from '../cms/cmsStore';
import type { Testimonial } from '../types/testimonial';

export async function uploadToBucket(
  bucket: 'thumbnails' | 'videos',
  file: Blob | File,
  fileName: string,
  onProgress?: (pct: number) => void
): Promise<string> {
  const f = file instanceof File ? file : new File([file], fileName, { type: file.type || 'image/webp' });
  if (bucket === 'thumbnails') {
    const asset = await uploadWebPImage(f, { bucket: 'thumbnails' });
    onProgress?.(100);
    return asset.url;
  }
  const vid = await uploadVideoToWistia({ file: f, name: fileName }, onProgress);
  return vid.local_url || vid.external_url || '';
}

export function subscribeTestimonialChanges(cb: () => void): () => void {
  return subscribeCmsChanges(cb);
}

export async function fetchPublishedTestimonials(): Promise<Testimonial[]> {
  const snap = await loadCmsSnapshot();
  const videoMap = new Map(snap.videos.map((v) => [v.id, v]));

  return [...snap.testimonials]
    .filter((t) => t.published)
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .map((t) => {
      const vid = t.video_id ? videoMap.get(t.video_id) : undefined;
      const resolvedUrl = vid?.local_url || vid?.external_url || t.video_url || '';
      const resolvedThumb =
        t.thumbnail_url || vid?.custom_thumbnail_url || vid?.thumbnail_url || '';
      return {
        ...t,
        video_type: t.video_type || (vid?.local_url ? 'upload' : 'url'),
        video_url: resolvedUrl,
        thumbnail_url: resolvedThumb,
        player_config: {
          ...(vid?.player_config || {}),
          ...(t.player_config || {}),
        },
      };
    });
}
