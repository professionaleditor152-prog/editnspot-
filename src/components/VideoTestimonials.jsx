import React, { useMemo } from 'react';
import CircularCarousel from './CircularCarousel';
import Reveal from './Reveal';
import Logo3DCarousel from './Logo3DCarousel';
import ReviewsWall from './ReviewsWall';
import { CINEMA_ACTOR_LOGOS, HOME_CLINIC_LOGOS } from '../data/seed';
import { useTestimonialRingData } from './TestimonialRingSection';

export default function VideoTestimonials({
  testimonials = [],
  clients = [],
  videos = [],
  onOpenModal,
  showRing = true,
}) {
  const clinicLogos = useMemo(() => {
    const withLogos = clients.filter((c) => Boolean(c.logoUrl));
    return withLogos.length > 0 ? withLogos : HOME_CLINIC_LOGOS;
  }, [clients]);

  const { ringItems, handleRingClick } = useTestimonialRingData(
    testimonials,
    videos,
    onOpenModal
  );

  return (
    <section id="testimonials" className="ve-section">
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
              {showRing
                ? 'Drag the ring, tap any card, and watch real client stories.'
                : 'Real clients. Real results.'}
            </p>
          </Reveal>
        </div>

        {clinicLogos.length > 0 && (
          <Reveal delay={260}>
            <div className="ve-testimonials-brands" aria-label="Clinics and brands">
              <Logo3DCarousel
                clients={clinicLogos}
                direction="right"
                itemHeight={36}
                gap={28}
                speed={28}
                minScale={0.72}
                maxScale={1.25}
                maxBlur={2}
              />
            </div>
          </Reveal>
        )}

        {CINEMA_ACTOR_LOGOS.length > 0 && (
          <Reveal delay={280}>
            <div className="ve-testimonials-brands" aria-label="Cinema actors" style={{ marginTop: '14px' }}>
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

        {showRing && ringItems.length > 0 && (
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
        )}

        <ReviewsWall
          testimonials={testimonials}
          googleProfileUrl="https://share.google/YNG4pcm69FZM3vQJT"
        />
      </div>
    </section>
  );
}
