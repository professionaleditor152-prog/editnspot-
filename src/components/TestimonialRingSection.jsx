import React, { useMemo } from 'react';
import CircularCarousel from './CircularCarousel';
import Logo3DCarousel from './Logo3DCarousel';
import Reveal from './Reveal';
import { CINEMA_ACTOR_LOGOS } from '../data/seed';
import { placeholderThumb, thumbOf } from '../lib/youtube';

const TESTIMONIAL_LOGO_MAP = [
  { match: /madrasapattinam/i, logoUrl: '/brands/brand-madrasapattinam-bakery.png' },
  { match: /phoenix|chord/i, logoUrl: '/brands/brand-chord.png' },
  { match: /janani/i, logoUrl: '/actors/actor-4.webp' },
  { match: /sr home/i, logoUrl: '/brands/brand-sr-home.png' },
  { match: /fasa/i, logoUrl: '/brands/brand-fasa.png' },
];

function resolveTestimonialLogo(t) {
  if (t?.logo_url) return t.logo_url;
  const hay = `${t?.client_name || ''} ${t?.brand || ''}`;
  return TESTIMONIAL_LOGO_MAP.find((entry) => entry.match.test(hay))?.logoUrl || '';
}

export function useTestimonialRingData(testimonials = [], videos = [], onOpenModal) {
  const videoMap = useMemo(() => new Map(videos.map((v) => [v.id, v])), [videos]);

  const ringItems = useMemo(() => {
    if (!testimonials.length) return [];
    const minCards = 8;
    const expanded = [];
    const repeatCount = Math.max(1, Math.ceil(minCards / testimonials.length));
    for (let r = 0; r < repeatCount; r++) {
      testimonials.forEach((t, idx) => {
        const vid = t.video_id ? videoMap.get(t.video_id) : null;
        const src =
          t.thumbnail_url ||
          vid?.custom_thumbnail_url ||
          vid?.thumbnail_url ||
          thumbOf(t.video_url) ||
          placeholderThumb(t.client_name || 'Client', 'square');
        const url = vid?.local_url || vid?.external_url || t.video_url || '';
        const logoUrl = resolveTestimonialLogo(t);
        expanded.push({
          id: `${t.id || idx}-${r}`,
          testimonialIndex: idx,
          src,
          alt: t.client_name || 'Client testimonial',
          title: t.client_name || 'Client',
          subtitle: t.brand || t.client_role || 'Testimonial',
          logoUrl,
          videoId: t.video_id || null,
          video: vid || null,
          url,
          posterUrl: src,
          vertical: vid?.player_config?.aspectRatio === '9:16',
          playerConfig: t.player_config || {},
        });
      });
    }
    return expanded;
  }, [testimonials, videoMap]);

  const modalList = useMemo(
    () =>
      testimonials.map((t) => {
        const vid = t.video_id ? videoMap.get(t.video_id) : null;
        return {
          title: t.client_name || 'Client Testimonial',
          subtitle: t.brand || t.client_role || '',
          videoId: t.video_id || null,
          video: vid || null,
          posterUrl:
            t.thumbnail_url ||
            vid?.custom_thumbnail_url ||
            vid?.thumbnail_url ||
            '',
          url: vid?.local_url || vid?.external_url || t.video_url || '',
          vertical: vid?.player_config?.aspectRatio === '9:16',
          playerConfig: t.player_config || {},
        };
      }),
    [testimonials, videoMap]
  );

  const handleRingClick = (item) => {
    if (!item || typeof onOpenModal !== 'function') return;
    onOpenModal(modalList, item.testimonialIndex ?? 0);
  };

  return { ringItems, handleRingClick };
}

export default function TestimonialRingSection({
  testimonials = [],
  videos = [],
  onOpenModal,
}) {
  const { ringItems, handleRingClick } = useTestimonialRingData(
    testimonials,
    videos,
    onOpenModal
  );

  if (!ringItems.length) return null;

  return (
    <section id="testimonial-ring" className="ve-section ve-showreel-section">
      <div className="ve-container">
        <div className="ve-center-header">
          <Reveal delay={0}>
            <p className="ve-eyebrow">Client Feedback</p>
          </Reveal>
          <Reveal delay={120}>
            <h2 className="ve-section-title">Hear it from them</h2>
          </Reveal>
          <Reveal delay={240}>
            <p className="ve-sub">
              Drag the ring, tap any card, and watch real client stories.
            </p>
          </Reveal>
        </div>

        {CINEMA_ACTOR_LOGOS.length > 0 && (
          <Reveal delay={260}>
            <div className="ve-testimonials-brands" aria-label="Cinema actors" style={{ marginBottom: '20px' }}>
              <p className="ve-eyebrow" style={{ textAlign: 'center', marginBottom: '10px' }}>
                Cinema Actors
              </p>
              <Logo3DCarousel
                clients={CINEMA_ACTOR_LOGOS}
                direction="right"
                itemHeight={38}
                gap={32}
                speed={26}
                minScale={0.72}
                maxScale={1.25}
                maxBlur={2}
              />
            </div>
          </Reveal>
        )}

        <Reveal delay={300}>
          <div className="ve-ring-wrap" aria-label="Interactive Testimonial Ring">
            <CircularCarousel
              items={ringItems}
              preset="cylinder"
              intro="rise"
              cardWidth={200}
              aspectRatio={9 / 16}
              speed={14}
              inlinePlay
              captions
              fadeColor="#0a0a0a"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
