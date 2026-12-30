import React, { useEffect, useMemo, useState } from 'react';
import { prefetchWistiaMedia } from '@cms/wistiaLoader';
import Reveal from './Reveal';
import Logo3DCarousel from './Logo3DCarousel';
import { CINEMA_ACTOR_LOGOS } from '../data/seed';
import { isPlayableVideo, placeholderThumb, thumbOf } from '../lib/youtube';
import '../styles/EditNSpot.css';

function formatDuration(sec) {
  const s = Math.max(0, Math.round(Number(sec) || 0));
  if (!s) return '0:30';
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export default function EditNSpot({
  settings,
  categories = [],
  works = [],
  videos = [],
  onOpenModal,
}) {
  const [activeCatId, setActiveCatId] = useState(() => categories[0]?.id || 'all');

  useEffect(() => {
    if (!categories.length) return;
    if (activeCatId === 'all') return;
    if (!categories.some((c) => c.id === activeCatId)) {
      setActiveCatId(categories[0].id);
    }
  }, [categories, activeCatId]);

  const videoMap = useMemo(() => new Map(videos.map((v) => [v.id, v])), [videos]);
  const categoryMap = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);

  const navCategories = useMemo(
    () => [...categories, { id: 'all', name: 'All Work' }],
    [categories]
  );

  const activeCategory = useMemo(
    () => (activeCatId === 'all' ? null : categories.find((c) => c.id === activeCatId) || categories[0] || null),
    [categories, activeCatId]
  );

  // Show all works when "All Work" is selected, exact works for a populated category, or pad empty ones
  const activeWorks = useMemo(() => {
    const filtered =
      activeCatId === 'all'
        ? works
        : activeCategory
          ? works.filter((w) => w.category_id === activeCategory.id)
          : works;
    if (filtered.length > 0 || activeCatId === 'all') return filtered;
    if (!activeCategory) return filtered;

    const readyPool = videos.filter((v) => v.published && v.status === 'ready');
    const filled = [...filtered];
    for (let i = filled.length; i < 4; i++) {
      const poolVid = readyPool.length > 0 ? readyPool[i % readyPool.length] : null;
      filled.push({
        id: `${activeCategory.id}-slot-${i + 1}`,
        category_id: activeCategory.id,
        title: `${activeCategory.name} · Reel ${i + 1}`,
        vertical: activeCategory.vertical !== false,
        video_id: poolVid?.id || null,
        custom_thumbnail_url: '',
      });
    }
    return filled;
  }, [works, activeCategory, videos]);

  const resolveThumb = (work) => {
    const vid = work.video_id ? videoMap.get(work.video_id) : null;
    if (work.custom_thumbnail_url) return work.custom_thumbnail_url;
    if (vid?.custom_thumbnail_url) return vid.custom_thumbnail_url;
    if (vid?.thumbnail_url) return vid.thumbnail_url;
    return thumbOf(work.url) || placeholderThumb(work.title || 'Reel', work.vertical ? 'vertical' : 'wide');
  };

  const handleCardOpen = (idx) => {
    if (typeof onOpenModal !== 'function') return;
    const modalItems = activeWorks.map((w) => {
      const vid = w.video_id ? videoMap.get(w.video_id) : null;
      return {
        title: w.title || activeCategory?.name || 'Portfolio Reel',
        subtitle: w.client_name || activeCategory?.name || '',
        videoId: w.video_id || null,
        video: vid || null,
        posterUrl: resolveThumb(w),
        url: vid?.local_url || vid?.external_url || w.url || '',
        vertical: w.vertical !== false,
        playerConfig: { ...(vid?.player_config || {}), ...(w.player_config || {}) },
      };
    });
    onOpenModal(modalItems, idx);
  };

  const renderCategoryTabs = (extraClass = '', ariaLabel = 'Video categories') => (
    <div
      className={`ve-portfolio-tabs ${extraClass}`.trim()}
      role="tablist"
      aria-label={ariaLabel}
    >
      {navCategories.map((cat) => {
        const isActive = cat.id === 'all' ? activeCatId === 'all' : cat.id === activeCategory?.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`ve-tab-pill ${isActive ? 'is-active' : ''}`}
            onClick={() => setActiveCatId(cat.id)}
          >
            {cat.name}
          </button>
        );
      })}
    </div>
  );

  return (
    <section id="portfolio" className="ve-section">
        <div className="ve-container">
          <div className="ve-center-header">
            <Reveal delay={0}>
              <p className="ve-eyebrow">{settings.portfolioEyebrow || 'The full collection'}</p>
            </Reveal>
            <Reveal delay={120}>
              <h2 className="ve-section-title">{settings.portfolioTitle || 'Entire Portfolio'}</h2>
            </Reveal>
          </div>

          <Reveal delay={180}>{renderCategoryTabs()}</Reveal>

          {(activeCategory?.id === 'cat-cinema-stars' || /cinema/i.test(activeCategory?.name || '')) &&
            CINEMA_ACTOR_LOGOS.length > 0 && (
              <div className="ve-logo-3d-wrap" aria-label="Cinema actors" style={{ marginBottom: '26px' }}>
                <Logo3DCarousel
                  clients={CINEMA_ACTOR_LOGOS}
                  direction="right"
                  itemHeight={44}
                  gap={36}
                  speed={28}
                />
              </div>
            )}

          <div className="ve-portfolio-grid" role="tabpanel" aria-label={activeCategory?.name || 'Videos'}>
            {activeWorks.map((work, idx) => {
              const vid = work.video_id ? videoMap.get(work.video_id) : null;
              const thumb = resolveThumb(work);
              const playable = Boolean(vid || isPlayableVideo(work.url));
              const numLabel = String(idx + 1).padStart(2, '0');
              const durLabel = formatDuration(vid?.duration);

              return (
                <Reveal key={work.id || idx} delay={Math.min(idx * 60, 240)}>
                  <button
                    type="button"
                    className="ve-video-card ve-video-card--vertical"
                    onPointerEnter={() => prefetchWistiaMedia(vid?.wistia_hashed_id)}
                    onTouchStart={() => prefetchWistiaMedia(vid?.wistia_hashed_id)}
                    onFocus={() => prefetchWistiaMedia(vid?.wistia_hashed_id)}
                    onClick={() => handleCardOpen(idx)}
                    aria-label={`Play ${work.title || 'video'}`}
                  >
                    <div className="ve-video-thumb-wrap">
                      <img
                        src={thumb}
                        alt={work.title || `${activeCategory?.name || 'Portfolio'} thumbnail`}
                        loading="lazy"
                        decoding="async"
                        className="ve-video-thumb"
                      />
                      <div className="ve-video-scrim" aria-hidden="true" />

                      <div className="ve-video-top-row" aria-hidden="true">
                        <span className="ve-video-index">
                          <strong>{numLabel}</strong>
                          <span className="ve-video-divider">|</span>
                          <span>{work.vertical === false ? 'VIDEO' : 'REEL'}</span>
                        </span>
                        <span className="ve-video-badge-hd">
                          <span className="ve-hd-dot" />
                          <span>HD</span>
                        </span>
                      </div>

                      <div className="ve-video-play" aria-hidden="true">
                        <span className="ve-reel-play-circle">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="7,4 20,12 7,20" />
                          </svg>
                        </span>
                      </div>

                      <div className="ve-video-caption">
                        <div className="ve-video-meta-row">
                          <span className="ve-video-cat-tag">
                            {(categoryMap.get(work.category_id)?.name || activeCategory?.name || 'REELS').toUpperCase()}
                          </span>
                          {playable && <span className="ve-video-dur">{durLabel}</span>}
                        </div>
                        <h3 className="ve-video-title">{work.title}</h3>
                      </div>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={120}>
            {renderCategoryTabs('ve-portfolio-tabs--bottom', 'Browse more video categories')}
          </Reveal>

          {settings.canvaUrl && (
            <Reveal delay={240}>
              <div className="ve-portfolio-more">
                <a
                  href={settings.canvaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ve-portfolio-link"
                >
                  <span>Watch Full Portfolio</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </Reveal>
          )}
        </div>
      </section>
  );
}
