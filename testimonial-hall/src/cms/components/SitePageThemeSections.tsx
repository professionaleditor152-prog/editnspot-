import { useEffect, useMemo, useRef, useState } from 'react';
import {
  deleteCollectionItem,
  newCmsUuid,
  reorderCollection,
  resetThemeToDefault,
  saveSiteSettings,
  saveThemeConfig,
  uploadWebPImage,
  upsertCollectionItem,
} from '../cmsStore';
import type { CmsSection, CmsSnapshot, SectionType, SiteSettings, SocialLink, ThemeConfig } from '../types';

interface Props {
  section: 'settings' | 'page-builder' | 'theme';
  snapshot: CmsSnapshot;
  actorEmail: string;
  showToast: (type: 'success' | 'error', msg: string) => void;
}

const SECTION_TYPES: Array<{ type: SectionType; label: string }> = [
  { type: 'hero', label: 'Hero Banner' },
  { type: 'stats', label: 'Stats Strip' },
  { type: 'works_grid', label: 'Works Portfolio Grid' },
  { type: 'skills_grid', label: 'Skills & Experience' },
  { type: 'video_strip', label: 'Video Showcase Strip' },
  { type: 'testimonials_hall', label: 'Testimonials & 3D Hall' },
  { type: 'packages', label: 'Pricing Packages' },
  { type: 'faq', label: 'FAQ Accordion' },
  { type: 'cta', label: 'Contact & Closing CTA' },
  { type: 'rich_text', label: 'Custom Rich Text + Media' },
];

const GOOGLE_FONT_OPTIONS = ['Oswald', 'DM Sans', 'Newsreader', 'Outfit', 'Syne', 'Space Grotesk', 'Inter', 'DM Mono'];

export default function SitePageThemeSections({ section, snapshot, actorEmail, showToast }: Props) {
  const [form, setForm] = useState<SiteSettings>(() => snapshot.site_settings);
  const [themeForm, setThemeForm] = useState<ThemeConfig>(() => snapshot.site_settings.theme);
  const [socialDraft, setSocialDraft] = useState<Partial<SocialLink> | null>(null);
  const syncedSectionRef = useRef<string>('');

  const [selectedPageId, setSelectedPageId] = useState(snapshot.pages[0]?.id || 'page-home');
  const [addSectionType, setAddSectionType] = useState<SectionType>('rich_text');
  const [editingSec, setEditingSec] = useState<CmsSection | null>(null);
  const [faqJsonText, setFaqJsonText] = useState('');
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  useEffect(() => {
    if (syncedSectionRef.current === section) return;
    syncedSectionRef.current = section;
    setForm(snapshot.site_settings);
    setThemeForm(snapshot.site_settings.theme);
  }, [section, snapshot.site_settings]);

  const pageSections = useMemo(
    () =>
      snapshot.sections
        .filter((s) => s.page_id === selectedPageId)
        .sort((a, b) => a.sort_order - b.sort_order),
    [snapshot.sections, selectedPageId]
  );

  if (section === 'settings') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Site Identity, Hero Video &amp; Contact</h3>
            <button
              type="button"
              className="cms-btn cms-btn-primary"
              onClick={async () => {
                await saveSiteSettings(form, actorEmail);
                showToast('success', 'Site settings published.');
              }}
            >
              Save Settings
            </button>
          </div>

          <div className="cms-grid-2">
            <div className="cms-field"><label className="cms-label">Site / Brand Name</label><input className="cms-input" value={form.site_name} onChange={(e) => setForm({ ...form, site_name: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Tagline</label><input className="cms-input" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Hero Eyebrow</label><input className="cms-input" value={form.hero_eyebrow} onChange={(e) => setForm({ ...form, hero_eyebrow: e.target.value })} /></div>
            <div className="cms-field">
              <label className="cms-label" htmlFor="hero-video-select">Hero Showcase Video (Wistia Library)</label>
              <select
                id="hero-video-select"
                className="cms-select"
                value={form.hero_video_id || ''}
                onChange={(e) => setForm({ ...form, hero_video_id: e.target.value || null })}
              >
                <option value="">None (Clean Portrait Hero)</option>
                {snapshot.videos.map((v) => (
                  <option key={v.id} value={v.id}>{v.title}</option>
                ))}
              </select>
            </div>
            <div className="cms-field"><label className="cms-label">Hero Headline HTML (&lt;em&gt; supported)</label><input className="cms-input" value={form.hero_title_html} onChange={(e) => setForm({ ...form, hero_title_html: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Hero Subheadline</label><input className="cms-input" value={form.hero_sub} onChange={(e) => setForm({ ...form, hero_sub: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Phone</label><input className="cms-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">WhatsApp Digits</label><input className="cms-input" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Contact Email</label><input className="cms-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Footer Text</label><input className="cms-input" value={form.footer_text} onChange={(e) => setForm({ ...form, footer_text: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">SEO Title</label><input className="cms-input" value={form.seo_title} onChange={(e) => setForm({ ...form, seo_title: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">SEO Description</label><input className="cms-input" value={form.seo_description} onChange={(e) => setForm({ ...form, seo_description: e.target.value })} /></div>
            <div className="cms-field">
              <label className="cms-label">Logo URL / Upload WebP</label>
              <div style={{ display: 'flex', gap: '8px' }}>
                <input className="cms-input" value={form.logo_url} onChange={(e) => setForm({ ...form, logo_url: e.target.value })} />
                <label className="cms-btn cms-btn-sm">
                  Upload
                  <input type="file" accept="image/*" style={{ display: 'none' }} onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const asset = await uploadWebPImage(f, { maxWidth: 512, maxHeight: 512 }, actorEmail);
                    setForm({ ...form, logo_url: asset.url });
                  }} />
                </label>
              </div>
            </div>
            <div className="cms-field"><label className="cms-label">Favicon URL</label><input className="cms-input" value={form.favicon_url} onChange={(e) => setForm({ ...form, favicon_url: e.target.value })} /></div>
          </div>
        </div>

        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Social Links ({snapshot.social_links.length})</h3>
            <button
              type="button"
              className="cms-btn cms-btn-primary"
              onClick={() =>
                setSocialDraft({
                  id: newCmsUuid(),
                  platform: 'YouTube',
                  label: '@naveenmedia',
                  url: 'https://youtube.com',
                  icon_type: 'link',
                  published: true,
                  sort_order: snapshot.social_links.length,
                })
              }
            >
              + Add Social Link
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {snapshot.social_links.map((s) => (
              <div key={s.id} className="cms-row">
                <div>
                  <strong>{s.platform}</strong> · <span style={{ color: 'var(--cms-muted)' }}>{s.label} — {s.url}</span>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button type="button" className="cms-btn cms-btn-sm" onClick={() => setSocialDraft(s)}>Edit</button>
                  <button type="button" className="cms-btn cms-btn-sm cms-btn-danger" onClick={() => deleteCollectionItem('social_links', s.id, actorEmail)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {socialDraft && (
          <div className="cms-modal-backdrop" onClick={() => setSocialDraft(null)}>
            <div className="cms-modal" style={{ maxWidth: '460px' }} onClick={(e) => e.stopPropagation()}>
              <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit Social Link</h3>
              <div className="cms-field"><label className="cms-label">Platform</label><input className="cms-input" value={socialDraft.platform || ''} onChange={(e) => setSocialDraft({ ...socialDraft, platform: e.target.value })} /></div>
              <div className="cms-field"><label className="cms-label">Label</label><input className="cms-input" value={socialDraft.label || ''} onChange={(e) => setSocialDraft({ ...socialDraft, label: e.target.value })} /></div>
              <div className="cms-field"><label className="cms-label">URL</label><input className="cms-input" value={socialDraft.url || ''} onChange={(e) => setSocialDraft({ ...socialDraft, url: e.target.value })} /></div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button type="button" className="cms-btn" onClick={() => setSocialDraft(null)}>Cancel</button>
                <button
                  type="button"
                  className="cms-btn cms-btn-primary"
                  onClick={async () => {
                    await upsertCollectionItem('social_links', socialDraft as SocialLink, actorEmail);
                    setSocialDraft(null);
                    showToast('success', 'Social link saved.');
                  }}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (section === 'page-builder') {
    const moveSection = async (fromIdx: number, toIdx: number) => {
      if (fromIdx === toIdx || toIdx < 0 || toIdx >= pageSections.length) return;
      const copy = [...pageSections];
      const [moved] = copy.splice(fromIdx, 1);
      copy.splice(toIdx, 0, moved);
      await reorderCollection('sections', copy.map((s) => s.id), actorEmail);
      showToast('success', 'Page section order updated.');
    };

    return (
      <div className="cms-card">
        <div className="cms-card-head">
          <div>
            <h3 className="cms-card-title">Page Builder (Drag or Arrow Reorder)</h3>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <select className="cms-select" style={{ maxWidth: '160px' }} value={selectedPageId} onChange={(e) => setSelectedPageId(e.target.value)}>
              {snapshot.pages.map((p) => (
                <option key={p.id} value={p.id}>{p.title} (/{p.slug})</option>
              ))}
            </select>
            <select className="cms-select" style={{ maxWidth: '180px' }} value={addSectionType} onChange={(e) => setAddSectionType(e.target.value as SectionType)}>
              {SECTION_TYPES.map((st) => (
                <option key={st.type} value={st.type}>{st.label}</option>
              ))}
            </select>
            <button
              type="button"
              className="cms-btn cms-btn-primary"
              onClick={async () => {
                const label = SECTION_TYPES.find((t) => t.type === addSectionType)?.label || addSectionType;
                await upsertCollectionItem(
                  'sections',
                  {
                    id: newCmsUuid(),
                    page_id: selectedPageId,
                    type: addSectionType,
                    eyebrow: 'Featured',
                    title: label,
                    subtitle: '',
                    content: addSectionType === 'faq' ? { faqs: [{ question: 'Turnaround time?', answer: '48 hours for reels.' }] } : {},
                    image_url: '',
                    video_id: null,
                    visible: true,
                    sort_order: pageSections.length,
                  },
                  actorEmail
                );
                showToast('success', `Added "${label}" section.`);
              }}
            >
              + Add Section
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {pageSections.map((sec, idx) => (
            <div
              key={sec.id}
              className="cms-row"
              draggable
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null) void moveSection(dragIdx, idx);
                setDragIdx(null);
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>
                  {idx + 1}. {sec.title || sec.type} <span className="cms-pill" style={{ marginLeft: '6px' }}>{sec.type}</span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{sec.eyebrow} {sec.subtitle}</div>
              </div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <button type="button" className="cms-btn cms-btn-sm" disabled={idx === 0} onClick={() => moveSection(idx, idx - 1)}>↑</button>
                <button type="button" className="cms-btn cms-btn-sm" disabled={idx === pageSections.length - 1} onClick={() => moveSection(idx, idx + 1)}>↓</button>
                <button
                  type="button"
                  className="cms-btn cms-btn-sm"
                  onClick={() => upsertCollectionItem('sections', { ...sec, visible: !sec.visible }, actorEmail)}
                >
                  {sec.visible ? 'Visible' : 'Hidden'}
                </button>
                <button
                  type="button"
                  className="cms-btn cms-btn-sm"
                  onClick={() => {
                    setFaqJsonText(JSON.stringify(sec.content?.faqs || [], null, 2));
                    setEditingSec(sec);
                  }}
                >
                  Edit Content
                </button>
                <button
                  type="button"
                  className="cms-btn cms-btn-sm cms-btn-danger"
                  onClick={() => deleteCollectionItem('sections', sec.id, actorEmail)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {editingSec && (
          <div className="cms-modal-backdrop" onClick={() => setEditingSec(null)}>
            <div className="cms-modal" onClick={(e) => e.stopPropagation()}>
              <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit Section ({editingSec.type})</h3>
              <div className="cms-field"><label className="cms-label">Eyebrow</label><input className="cms-input" value={editingSec.eyebrow} onChange={(e) => setEditingSec({ ...editingSec, eyebrow: e.target.value })} /></div>
              <div className="cms-field"><label className="cms-label">Title</label><input className="cms-input" value={editingSec.title} onChange={(e) => setEditingSec({ ...editingSec, title: e.target.value })} /></div>
              <div className="cms-field"><label className="cms-label">Subtitle</label><input className="cms-input" value={editingSec.subtitle} onChange={(e) => setEditingSec({ ...editingSec, subtitle: e.target.value })} /></div>
              <div className="cms-field">
                <label className="cms-label">Section Video</label>
                <select className="cms-select" value={editingSec.video_id || ''} onChange={(e) => setEditingSec({ ...editingSec, video_id: e.target.value || null })}>
                  <option value="">None</option>
                  {snapshot.videos.map((v) => <option key={v.id} value={v.id}>{v.title}</option>)}
                </select>
              </div>
              {editingSec.type === 'rich_text' && (
                <div className="cms-field">
                  <label className="cms-label">Rich Text Body</label>
                  <textarea
                    className="cms-textarea"
                    rows={4}
                    value={editingSec.content?.richHtml || ''}
                    onChange={(e) => setEditingSec({ ...editingSec, content: { ...editingSec.content, richHtml: e.target.value } })}
                  />
                </div>
              )}
              {editingSec.type === 'faq' && (
                <div className="cms-field">
                  <label className="cms-label">FAQ Items JSON ([&#123;&quot;question&quot;:&quot;...&quot;,&quot;answer&quot;:&quot;...&quot;&#125;])</label>
                  <textarea className="cms-textarea" rows={5} value={faqJsonText} onChange={(e) => setFaqJsonText(e.target.value)} />
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button type="button" className="cms-btn" onClick={() => setEditingSec(null)}>Cancel</button>
                <button
                  type="button"
                  className="cms-btn cms-btn-primary"
                  onClick={async () => {
                    let nextContent = { ...editingSec.content };
                    if (editingSec.type === 'faq') {
                      try {
                        nextContent.faqs = JSON.parse(faqJsonText || '[]');
                      } catch {
                        return showToast('error', 'Invalid FAQ JSON.');
                      }
                    }
                    await upsertCollectionItem('sections', { ...editingSec, content: nextContent }, actorEmail);
                    setEditingSec(null);
                    showToast('success', 'Section saved.');
                  }}
                >
                  Save Section
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Theme Editor
  return (
    <div className="cms-grid-2">
      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Theme Tokens &amp; Motion</h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="cms-btn"
              onClick={async () => {
                const updated = await resetThemeToDefault(actorEmail);
                setThemeForm(updated.theme);
                showToast('success', 'Theme reset to defaults.');
              }}
            >
              Reset to Default
            </button>
            <button
              type="button"
              className="cms-btn cms-btn-primary"
              onClick={async () => {
                await saveThemeConfig(themeForm, actorEmail);
                showToast('success', 'Theme published to site.');
              }}
            >
              Apply Theme
            </button>
          </div>
        </div>

        <div className="cms-grid-2">
          <div className="cms-field"><label className="cms-label">Page Background</label><input type="color" value={themeForm.bg} onChange={(e) => setThemeForm({ ...themeForm, bg: e.target.value })} /></div>
          <div className="cms-field"><label className="cms-label">Surface Card</label><input type="color" value={themeForm.surface} onChange={(e) => setThemeForm({ ...themeForm, surface: e.target.value })} /></div>
          <div className="cms-field"><label className="cms-label">Primary Accent</label><input type="color" value={themeForm.accent} onChange={(e) => setThemeForm({ ...themeForm, accent: e.target.value })} /></div>
          <div className="cms-field"><label className="cms-label">Ink Text</label><input type="color" value={themeForm.ink} onChange={(e) => setThemeForm({ ...themeForm, ink: e.target.value })} /></div>
          <div className="cms-field">
            <label className="cms-label">Display Font (Google Fonts)</label>
            <select className="cms-select" value={themeForm.displayFont} onChange={(e) => setThemeForm({ ...themeForm, displayFont: e.target.value })}>
              {GOOGLE_FONT_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div className="cms-field">
            <label className="cms-label">Body Font</label>
            <select className="cms-select" value={themeForm.bodyFont} onChange={(e) => setThemeForm({ ...themeForm, bodyFont: e.target.value })}>
              {GOOGLE_FONT_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
        </div>

        <div className="cms-field">
          <label className="cms-label">Global Corner Radius ({themeForm.radius}px)</label>
          <input type="range" min={0} max={28} value={themeForm.radius} onChange={(e) => setThemeForm({ ...themeForm, radius: Number(e.target.value) })} />
        </div>

        <label className="cms-row" style={{ cursor: 'pointer' }}>
          <span>Enable Animations (always honors prefers-reduced-motion)</span>
          <input type="checkbox" checked={themeForm.animationsEnabled} onChange={(e) => setThemeForm({ ...themeForm, animationsEnabled: e.target.checked })} />
        </label>
      </div>

      <div className="cms-card">
        <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Theme Live Preview</h3>
        <div
          style={{
            background: themeForm.bg,
            color: themeForm.ink,
            padding: '24px',
            borderRadius: `${themeForm.radius}px`,
            border: '1px solid rgba(255,255,255,0.12)',
            fontFamily: themeForm.bodyFont,
          }}
        >
          <div style={{ fontFamily: themeForm.monoFont, fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: themeForm.accent }}>
            Theme Token Preview
          </div>
          <h4 style={{ fontFamily: themeForm.displayFont, fontSize: '28px', margin: '8px 0' }}>
            Cinematic Edits Built To Convert
          </h4>
          <p style={{ opacity: 0.78, marginBottom: '16px' }}>
            Surface, font pairing, accent gold, and corner radius preview in real time.
          </p>
          <span
            style={{
              display: 'inline-block',
              padding: '9px 18px',
              borderRadius: `${Math.max(6, themeForm.radius - 4)}px`,
              background: themeForm.accent,
              color: themeForm.bg,
              fontWeight: 600,
              fontSize: '13px',
            }}
          >
            Primary Action Button
          </span>
        </div>
      </div>
    </div>
  );
}
