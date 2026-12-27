import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumbs';
import ClosingCTA from '../components/ClosingCTA';
import SeoHead from '../components/SeoHead';
import NotFoundPage from './NotFoundPage';
import { BLOG_POSTS } from '../data/blogData';
import { canonicalForPath } from '../config/siteConfig';
import './Pages.css';

function slugifyHeading(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default function BlogPostPage({ settings = {}, socialLinks = [] }) {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);

  const post = useMemo(
    () => BLOG_POSTS.find((p) => p.slug === slug) || null,
    [slug]
  );

  const relatedPosts = useMemo(
    () => BLOG_POSTS.filter((p) => p.slug !== post?.slug).slice(0, 3),
    [post?.slug]
  );

  if (!post) {
    return <NotFoundPage />;
  }

  const articlePath = `/blog/${post.slug}/`;
  const canonicalUrl = canonicalForPath(articlePath);

  const crumbs = [
    { label: 'Home', path: '/' },
    { label: 'Blog', path: '/blog/' },
    { label: post.title, path: articlePath },
  ];

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const shareText = encodeURIComponent(`${post.title} — EDITNSPOT`);
  const shareUrl = encodeURIComponent(canonicalUrl);

  return (
    <div className="ve-route-view">
      <SeoHead
        pathname={articlePath}
        title={post.seoTitle}
        description={post.seoDescription}
        keywords={(post.tags || []).join(', ')}
        image={post.thumb}
        ogType="article"
        breadcrumbsOverride={crumbs}
        faqs={post.faqs || []}
        articleData={post}
      />

      <Breadcrumbs pathname={articlePath} items={crumbs} />

      <article className="ve-article-wrap">
        <header className="ve-article-header">
          <div className="ve-blog-meta" style={{ justifyContent: 'center' }}>
            <span className="ve-sp-step-num" style={{ margin: 0 }}>{post.category}</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <time dateTime={post.publishedAt}>{post.dateLabel}</time>
          </div>

          <h1 className="ve-h1" style={{ marginTop: '14px', fontSize: 'clamp(28px, 4.4vw, 48px)' }}>
            {post.title}
          </h1>

          <p className="ve-sub" style={{ margin: '14px auto 0', maxWidth: '680px' }}>
            {post.excerpt}
          </p>

          <div className="ve-article-author-row">
            <img
              src="/naveen-portrait.jpg"
              alt="Naveen Kumar"
              width={40}
              height={40}
              style={{ borderRadius: '50%', objectFit: 'cover', border: '1.5px solid var(--gold-hi)' }}
            />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)' }}>Naveen Kumar</div>
              <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
                Founder, EDITNSPOT · India &amp; Singapore Work Experience
              </div>
            </div>
            <img
              src="/singapore-experience.png"
              alt="Singapore Work Experience"
              width={26}
              height={26}
              style={{ borderRadius: '50%', marginLeft: '4px' }}
            />
          </div>
        </header>

        <div className="ve-article-hero-img">
          <img src={post.thumb} alt={post.thumbAlt || post.title} loading="eager" decoding="async" />
        </div>

        <div className="ve-article-body">
          {Array.isArray(post.keyTakeaways) && post.keyTakeaways.length > 0 && (
            <aside className="ve-glass-card ve-sp-card ve-article-takeaways" aria-label="Key takeaways">
              <h2 style={{ margin: '0 0 10px', fontSize: '17px', color: 'var(--gold-hi)' }}>Key Takeaways</h2>
              <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text)', fontSize: '14.5px', lineHeight: 1.55 }}>
                {post.keyTakeaways.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          )}

          {post.sections.length > 1 && (
            <nav className="ve-glass-card ve-sp-card ve-article-toc" aria-label="Table of contents">
              <h2 style={{ margin: '0 0 8px', fontSize: '14px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--gold-hi)' }}>
                In This Guide
              </h2>
              <ol style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {post.sections.map((sec) => {
                  const id = slugifyHeading(sec.heading);
                  return (
                    <li key={id}>
                      <a href={`#${id}`} style={{ color: 'var(--text)', textDecoration: 'none', fontSize: '14px' }}>
                        {sec.heading}
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          {post.sections.map((sec) => {
            const id = slugifyHeading(sec.heading);
            return (
              <section key={id} id={id} className="ve-article-section">
                <h2>{sec.heading}</h2>
                {sec.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </section>
            );
          })}

          {Array.isArray(post.faqs) && post.faqs.length > 0 && (
            <section className="ve-article-section" aria-label="Frequently asked questions">
              <h2>Frequently Asked Questions</h2>
              <div className="ve-sp-faq-list" style={{ margin: 0, maxWidth: '100%' }}>
                {post.faqs.map((faq) => (
                  <details key={faq.question} className="ve-glass-card ve-sp-faq">
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Off-Page SEO Share & Distribution */}
          <aside className="ve-glass-card ve-sp-card ve-article-share" aria-label="Share this insight">
            <div>
              <h2 style={{ margin: '0 0 4px', fontSize: '16px' }}>Share This Insight</h2>
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--muted)' }}>
                Save or share the canonical guide with your marketing or creative team.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button type="button" onClick={handleCopyUrl} className="ve-sp-btn-ghost" style={{ minHeight: '40px', padding: '7px 14px', fontSize: '13px' }}>
                {copied ? 'Link Copied ✓' : 'Copy Link'}
              </button>
              <a
                href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ve-sp-btn-ghost"
                style={{ minHeight: '40px', padding: '7px 14px', fontSize: '13px' }}
              >
                WhatsApp
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ve-sp-btn-ghost"
                style={{ minHeight: '40px', padding: '7px 14px', fontSize: '13px' }}
              >
                LinkedIn
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ve-sp-btn-ghost"
                style={{ minHeight: '40px', padding: '7px 14px', fontSize: '13px' }}
              >
                X / Twitter
              </a>
            </div>
          </aside>

          {/* E-E-A-T Author Card */}
          <aside className="ve-glass-card ve-sp-card ve-article-bio" aria-label="About the author">
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
              <img
                src="/naveen-portrait.jpg"
                alt="Naveen Kumar portrait"
                width={64}
                height={64}
                loading="lazy"
                style={{ borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--gold-hi)' }}
              />
              <div style={{ flex: 1, minWidth: '220px' }}>
                <h2 style={{ margin: '0 0 4px', fontSize: '17px' }}>Written by Naveen Kumar</h2>
                <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--muted)', lineHeight: 1.55 }}>
                  Founder of EDITNSPOT — 2,700+ videos edited for 49+ clinics, creators, and agencies across India,
                  Singapore, and Malaysia, rated 4.9★ on Google.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px', fontSize: '13px' }}>
                  <Link to={post.relatedService} style={{ color: 'var(--gold-hi)', fontWeight: 600, textDecoration: 'none' }}>
                    {post.relatedLabel} →
                  </Link>
                  <Link to="/portfolio" style={{ color: 'var(--text)', textDecoration: 'none' }}>
                    Watch Portfolio
                  </Link>
                  <a
                    href="https://share.google/IHpr5hmpfZlv3T0eA"
                    target="_blank"
                    rel="me noopener noreferrer"
                    style={{ color: 'var(--muted)', textDecoration: 'none' }}
                  >
                    Google Business Profile ↗
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <section className="ve-section" style={{ paddingTop: '28px' }}>
        <div className="ve-container">
          <div className="ve-center-header" style={{ marginBottom: '28px' }}>
            <p className="ve-eyebrow">Continue Reading</p>
            <h2 className="ve-section-title" style={{ fontSize: 'clamp(24px, 4vw, 38px)' }}>More SEO &amp; Studio Insights</h2>
          </div>
          <div className="ve-sp-grid-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            {relatedPosts.map((rp) => (
              <Link
                key={rp.id}
                to={`/blog/${rp.slug}`}
                className="ve-glass-card ve-sp-card"
                style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}
              >
                <span className="ve-blog-meta">{rp.category} · {rp.readTime}</span>
                <h3 style={{ fontSize: '16px', lineHeight: 1.35 }}>{rp.title}</h3>
                <span style={{ color: 'var(--gold-hi)', fontSize: '13px', fontWeight: 600, marginTop: 'auto' }}>
                  Read Article →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ClosingCTA settings={settings} socialLinks={socialLinks} />
    </div>
  );
}
