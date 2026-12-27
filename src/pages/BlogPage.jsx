import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import ClosingCTA from '../components/ClosingCTA';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogData';
import { SEO_PILLARS } from '../data/siteRoutes';
import './Pages.css';

export default function BlogPage({ settings = {}, socialLinks = [] }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQ);
  const [selectedCat, setSelectedCat] = useState('All');

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      const catOk = selectedCat === 'All' || p.category === selectedCat;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCat]);

  const featuredPost = filteredPosts[0] || null;
  const gridPosts = filteredPosts.slice(1);

  const handleSearchChange = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val.trim() }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  return (
    <div className="ve-route-view">
      <Breadcrumbs pathname="/blog" />

      <section className="ve-sp-hero" style={{ paddingBottom: '42px' }}>
        <div className="ve-container">
          <p className="ve-eyebrow">Global Creative &amp; SEO Journal</p>
          <h1 className="ve-h1">
            EDITNSPOT <em>Blog &amp; Insights</em>
          </h1>
          <p className="ve-sub" style={{ margin: '14px auto 0' }}>
            Playbooks from 2,700+ videos, worldwide web builds, and full-stack SEO (On-Page, Technical, Local &amp;
            Off-Page) for brands across India, Singapore, Malaysia, and global remote teams.
          </p>

          <div className="ve-blog-controls">
            <label className="ve-blog-search-wrap" aria-label="Search blog articles">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search SEO, reels, DaVinci, Google Profile, Singapore..."
                className="ve-blog-search-input"
              />
            </label>

            <div className="ve-blog-cat-row" role="tablist" aria-label="Filter articles by topic">
              {BLOG_CATEGORIES.map((cat) => {
                const active = selectedCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`ve-tab-pill ${active ? 'is-active' : ''}`}
                    style={{ minHeight: '40px', padding: '7px 14px', fontSize: '12.5px' }}
                    onClick={() => setSelectedCat(cat)}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredPost && (
        <section className="ve-section" style={{ paddingTop: '36px', paddingBottom: '20px' }}>
          <div className="ve-container">
            <article className="ve-glass-card ve-blog-featured">
              <Link to={`/blog/${featuredPost.slug}`} className="ve-blog-featured-media">
                <img
                  src={featuredPost.thumb}
                  alt={featuredPost.thumbAlt || featuredPost.title}
                  loading="eager"
                  decoding="async"
                />
              </Link>
              <div className="ve-blog-featured-body">
                <div className="ve-blog-meta">
                  <span className="ve-sp-step-num" style={{ margin: 0 }}>FEATURED · {featuredPost.category}</span>
                  <span>{featuredPost.readTime}</span>
                  <span>·</span>
                  <time dateTime={featuredPost.publishedAt}>{featuredPost.dateLabel}</time>
                </div>
                <h2 style={{ margin: '10px 0 10px', fontSize: 'clamp(21px, 2.4vw, 28px)', lineHeight: 1.25 }}>
                  <Link to={`/blog/${featuredPost.slug}`} style={{ color: 'var(--text)', textDecoration: 'none' }}>
                    {featuredPost.title}
                  </Link>
                </h2>
                <p style={{ margin: '0 0 16px', color: 'var(--muted)', fontSize: '15px', lineHeight: 1.6 }}>
                  {featuredPost.excerpt}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                  <Link to={`/blog/${featuredPost.slug}`} className="ve-sp-btn-primary">
                    Read Full Article →
                  </Link>
                  <Link to={featuredPost.relatedService} className="ve-sp-btn-ghost">
                    {featuredPost.relatedLabel}
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="ve-section" style={{ paddingTop: '24px', paddingBottom: '36px' }}>
        <div className="ve-container">
          {filteredPosts.length === 0 ? (
            <div className="ve-glass-card ve-sp-card" style={{ textAlign: 'center', maxWidth: '520px', margin: '0 auto' }}>
              <h3>No articles match “{query}”</h3>
              <p style={{ marginTop: '8px' }}>Reset your filter to explore all video editing and SEO insights.</p>
              <button
                type="button"
                className="ve-sp-btn-primary"
                style={{ marginTop: '14px' }}
                onClick={() => {
                  setSelectedCat('All');
                  handleSearchChange('');
                }}
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="ve-blog-grid">
              {gridPosts.map((post) => (
                <article key={post.id} className="ve-glass-card ve-blog-card">
                  <Link to={`/blog/${post.slug}`} className="ve-blog-media">
                    <img
                      src={post.thumb}
                      alt={post.thumbAlt || post.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <div className="ve-blog-body">
                    <div>
                      <div className="ve-blog-meta">
                        <span>{post.category}</span>
                        <span>·</span>
                        <span>{post.readTime}</span>
                        <span>·</span>
                        <time dateTime={post.publishedAt}>{post.dateLabel}</time>
                      </div>
                      <h2 style={{ margin: '10px 0 8px', fontSize: '19px', lineHeight: 1.3 }}>
                        <Link to={`/blog/${post.slug}`} style={{ color: 'var(--text)', textDecoration: 'none' }}>
                          {post.title}
                        </Link>
                      </h2>
                      <p style={{ margin: 0, color: 'var(--muted)', fontSize: '14px', lineHeight: 1.55 }}>
                        {post.excerpt}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="ve-sp-btn-ghost"
                        style={{ minHeight: '40px', padding: '7px 14px', fontSize: '13px' }}
                      >
                        Read Article →
                      </Link>
                      <Link
                        to={post.relatedService}
                        style={{ color: 'var(--gold-hi)', fontSize: '12.5px', fontWeight: 600, textDecoration: 'none' }}
                      >
                        {post.relatedLabel} →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4-Pillar Global + Local SEO Architecture */}
      <section className="ve-section" style={{ paddingTop: '24px' }}>
        <div className="ve-container">
          <div className="ve-center-header">
            <p className="ve-eyebrow">Worldwide &amp; Local Framework</p>
            <h2 className="ve-section-title">How EDITNSPOT Builds 4-Pillar SEO</h2>
            <p className="ve-sub">
              Every project combines On-Page, Technical, Local, and Off-Page signals for sustainable search visibility.
            </p>
          </div>
          <div className="ve-sp-grid-2">
            {SEO_PILLARS.map((pillar) => (
              <article key={pillar.id} className="ve-glass-card ve-sp-card">
                <span className="ve-sp-step-num">{pillar.badge}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.detail}</p>
              </article>
            ))}
          </div>
          <div className="ve-sp-cta-row">
            <Link to="/digital-marketing" className="ve-sp-btn-primary">
              Digital Marketing &amp; SEO Services →
            </Link>
            <Link to="/website-development" className="ve-sp-btn-ghost">
              Explore Website Development
            </Link>
          </div>
        </div>
      </section>

      <ClosingCTA settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
