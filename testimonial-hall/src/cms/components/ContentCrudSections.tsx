import { useEffect, useRef, useState } from 'react';
import { renderTestimonialLabelCanvas } from '../../lib/labelCanvas';
import { deleteCollectionItem, newCmsUuid, reorderCollection, uploadWebPImage, upsertCollectionItem } from '../cmsStore';
import type {
  AboutBlock,
  AspectRatio,
  CmsSnapshot,
  CmsTestimonial,
  PackageItem,
  SkillCategory,
  SkillItem,
  StatItem,
  WorkCategory,
  WorkItem,
} from '../types';

interface Props {
  section: 'skills' | 'works' | 'packages' | 'testimonials' | 'about';
  snapshot: CmsSnapshot;
  actorEmail: string;
  showToast: (type: 'success' | 'error', msg: string) => void;
}

function makeId(_prefix: string) {
  return newCmsUuid();
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'cat';
}

export default function ContentCrudSections({ section, snapshot, actorEmail, showToast }: Props) {
  // Drag reorder helper state
  const [dragIdx, setDragIdx] = useState<number | null>(null);

  // Category modal/form state
  const [newSkillCat, setNewSkillCat] = useState('');
  const [editingSkillCat, setEditingSkillCat] = useState<SkillCategory | null>(null);
  const [newWorkCat, setNewWorkCat] = useState('');
  const [editingWorkCat, setEditingWorkCat] = useState<WorkCategory | null>(null);

  // Skill editor
  const [skillForm, setSkillForm] = useState<Partial<SkillItem> | null>(null);
  // Work editor
  const [workForm, setWorkForm] = useState<Partial<WorkItem> | null>(null);
  const [cropZoom, setCropZoom] = useState(1);
  const [cropX, setCropX] = useState(0);
  const [cropY, setCropY] = useState(0);
  // Package editor
  const [pkgForm, setPkgForm] = useState<Partial<PackageItem> | null>(null);
  const [pkgFeaturesText, setPkgFeaturesText] = useState('');
  // Testimonial editor
  const [testForm, setTestForm] = useState<Partial<CmsTestimonial> | null>(null);
  const wallPreviewCanvasRef = useRef<HTMLCanvasElement>(null);
  // About & Stats editor
  const [aboutForm, setAboutForm] = useState<Partial<AboutBlock> | null>(null);
  const [aboutBulletsText, setAboutBulletsText] = useState('');
  const [aboutToolsText, setAboutToolsText] = useState('');
  const [statForm, setStatForm] = useState<Partial<StatItem> | null>(null);

  useEffect(() => {
    const canvas = wallPreviewCanvasRef.current;
    if (!canvas || !testForm) return;
    renderTestimonialLabelCanvas(
      {
        client_name: testForm.client_name || 'Client Name',
        client_role: testForm.client_role || null,
        brand: testForm.brand || testForm.client_role || 'Brand / Clinic',
        year: testForm.year || new Date().getFullYear(),
      },
      canvas
    );
  }, [testForm]);

  const reorderRows = async <K extends 'skills' | 'works' | 'packages' | 'testimonials' | 'about_blocks' | 'stats'>(
    table: K,
    list: Array<{ id: string }>,
    fromIdx: number,
    toIdx: number
  ) => {
    if (fromIdx === toIdx || toIdx < 0 || toIdx >= list.length) return;
    const copy = [...list];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    await reorderCollection(table, copy.map((r) => r.id), actorEmail);
    showToast('success', 'Order saved.');
  };

  if (section === 'skills') {
    const sortedCats = [...snapshot.skill_categories].sort((a, b) => a.sort_order - b.sort_order);
    const sortedSkills = [...snapshot.skills].sort((a, b) => a.sort_order - b.sort_order);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Skill Categories</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                className="cms-input"
                placeholder="New skill category..."
                value={newSkillCat}
                onChange={(e) => setNewSkillCat(e.target.value)}
                style={{ maxWidth: '200px' }}
              />
              <button
                type="button"
                className="cms-btn cms-btn-primary"
                onClick={async () => {
                  if (!newSkillCat.trim()) return;
                  await upsertCollectionItem(
                    'skill_categories',
                    {
                      id: makeId('scat'),
                      name: newSkillCat.trim(),
                      slug: slugify(newSkillCat),
                      active: true,
                      sort_order: sortedCats.length,
                    },
                    actorEmail
                  );
                  setNewSkillCat('');
                  showToast('success', 'Skill category added.');
                }}
              >
                + Add Category
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {sortedCats.map((cat) => (
              <div key={cat.id} className="cms-row" style={{ padding: '7px 12px', gap: '8px' }}>
                {editingSkillCat?.id === cat.id ? (
                  <>
                    <input
                      className="cms-input"
                      style={{ width: '140px', padding: '4px 8px' }}
                      value={editingSkillCat.name}
                      onChange={(e) => setEditingSkillCat({ ...editingSkillCat, name: e.target.value })}
                    />
                    <button
                      type="button"
                      className="cms-btn cms-btn-sm cms-btn-primary"
                      onClick={async () => {
                        await upsertCollectionItem('skill_categories', editingSkillCat, actorEmail);
                        setEditingSkillCat(null);
                        showToast('success', 'Category renamed.');
                      }}
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    <span style={{ fontWeight: 600 }}>{cat.name}</span>
                    <button type="button" className="cms-btn cms-btn-sm" onClick={() => setEditingSkillCat(cat)}>
                      Rename
                    </button>
                    <button
                      type="button"
                      className="cms-btn cms-btn-sm cms-btn-danger"
                      onClick={async () => {
                        if (window.confirm(`Delete category "${cat.name}"?`)) {
                          await deleteCollectionItem('skill_categories', cat.id, actorEmail);
                          showToast('success', 'Category deleted.');
                        }
                      }}
                    >
                      ×
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Skills ({sortedSkills.length}) — Drag to Reorder</h3>
            <button
              type="button"
              className="cms-btn cms-btn-primary"
              onClick={() =>
                setSkillForm({
                  id: makeId('skill'),
                  category_id: sortedCats[0]?.id || null,
                  name: '',
                  level: '95%',
                  description: '',
                  icon: '🎬',
                  video_id: null,
                  tags: [],
                  featured: false,
                  published: true,
                  sort_order: sortedSkills.length,
                })
              }
            >
              + Add Skill
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {sortedSkills.map((sk, idx) => {
              const cat = sortedCats.find((c) => c.id === sk.category_id);
              const vid = snapshot.videos.find((v) => v.id === sk.video_id);
              return (
                <div
                  key={sk.id}
                  className="cms-row"
                  draggable
                  onDragStart={() => setDragIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragIdx !== null) void reorderRows('skills', sortedSkills, dragIdx, idx);
                    setDragIdx(null);
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>
                      {sk.icon} {sk.name} <span style={{ color: 'var(--cms-gold)' }}>({sk.level})</span>
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>
                      Category: {cat?.name || 'Uncategorized'} {vid ? `· Video: ${vid.title}` : ''}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <button type="button" className="cms-btn cms-btn-sm" onClick={() => setSkillForm(sk)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="cms-btn cms-btn-sm"
                      onClick={() => upsertCollectionItem('skills', { ...sk, published: !sk.published }, actorEmail)}
                    >
                      {sk.published ? 'Published' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      className="cms-btn cms-btn-sm cms-btn-danger"
                      onClick={async () => {
                        if (window.confirm(`Delete skill "${sk.name}"?`)) {
                          await deleteCollectionItem('skills', sk.id, actorEmail);
                          showToast('success', 'Skill deleted.');
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {skillForm && (
          <div className="cms-modal-backdrop" onClick={() => setSkillForm(null)}>
            <div className="cms-modal" onClick={(e) => e.stopPropagation()}>
              <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit Skill</h3>
              <div className="cms-grid-2">
                <div className="cms-field">
                  <label className="cms-label">Skill Name *</label>
                  <input
                    className="cms-input"
                    value={skillForm.name || ''}
                    onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
                  />
                </div>
                <div className="cms-field">
                  <label className="cms-label">Category</label>
                  <select
                    className="cms-select"
                    value={skillForm.category_id || ''}
                    onChange={(e) => setSkillForm({ ...skillForm, category_id: e.target.value || null })}
                  >
                    <option value="">Uncategorized</option>
                    {sortedCats.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div className="cms-field">
                  <label className="cms-label">Level / Metric</label>
                  <input
                    className="cms-input"
                    value={skillForm.level || ''}
                    onChange={(e) => setSkillForm({ ...skillForm, level: e.target.value })}
                  />
                </div>
                <div className="cms-field">
                  <label className="cms-label">Linked Showcase Video</label>
                  <select
                    className="cms-select"
                    value={skillForm.video_id || ''}
                    onChange={(e) => setSkillForm({ ...skillForm, video_id: e.target.value || null })}
                  >
                    <option value="">None</option>
                    {snapshot.videos.map((v) => (
                      <option key={v.id} value={v.id}>{v.title}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="cms-field">
                <label className="cms-label">Description</label>
                <textarea
                  className="cms-textarea"
                  rows={3}
                  value={skillForm.description || ''}
                  onChange={(e) => setSkillForm({ ...skillForm, description: e.target.value })}
                />
              </div>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                <label><input type="checkbox" checked={Boolean(skillForm.published)} onChange={(e) => setSkillForm({ ...skillForm, published: e.target.checked })} /> Published</label>
                <label><input type="checkbox" checked={Boolean(skillForm.featured)} onChange={(e) => setSkillForm({ ...skillForm, featured: e.target.checked })} /> Featured</label>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button type="button" className="cms-btn" onClick={() => setSkillForm(null)}>Cancel</button>
                <button
                  type="button"
                  className="cms-btn cms-btn-primary"
                  onClick={async () => {
                    if (!skillForm.name?.trim()) return showToast('error', 'Skill name is required.');
                    await upsertCollectionItem('skills', skillForm as SkillItem, actorEmail);
                    setSkillForm(null);
                    showToast('success', 'Skill saved.');
                  }}
                >
                  Save Skill
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (section === 'works') {
    const sortedCats = [...snapshot.work_categories].sort((a, b) => a.sort_order - b.sort_order);
    const sortedWorks = [...snapshot.works].sort((a, b) => a.sort_order - b.sort_order);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Work Categories ({sortedCats.length})</h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                className="cms-input"
                placeholder="New work category..."
                value={newWorkCat}
                onChange={(e) => setNewWorkCat(e.target.value)}
                style={{ maxWidth: '200px' }}
              />
              <button
                type="button"
                className="cms-btn cms-btn-primary"
                onClick={async () => {
                  if (!newWorkCat.trim()) return;
                  await upsertCollectionItem(
                    'work_categories',
                    {
                      id: makeId('wcat'),
                      name: newWorkCat.trim(),
                      slug: slugify(newWorkCat),
                      vertical: true,
                      featured: false,
                      published: true,
                      sort_order: sortedCats.length,
                    },
                    actorEmail
                  );
                  setNewWorkCat('');
                  showToast('success', 'Work category added.');
                }}
              >
                + Add Category
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {sortedCats.map((cat) => (
              <div key={cat.id} className="cms-row" style={{ padding: '7px 12px', gap: '8px' }}>
                {editingWorkCat?.id === cat.id ? (
                  <>
                    <input
                      className="cms-input"
                      style={{ width: '140px', padding: '4px 8px' }}
                      value={editingWorkCat.name}
                      onChange={(e) => setEditingWorkCat({ ...editingWorkCat, name: e.target.value })}
                    />
                    <button
                      type="button"
                      className="cms-btn cms-btn-sm cms-btn-primary"
                      onClick={async () => {
                        await upsertCollectionItem('work_categories', editingWorkCat, actorEmail);
                        setEditingWorkCat(null);
                        showToast('success', 'Category renamed.');
                      }}
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <>
                    <span>{cat.name}</span>
                    <button type="button" className="cms-btn cms-btn-sm" onClick={() => setEditingWorkCat(cat)}>
                      Rename
                    </button>
                    <button
                      type="button"
                      className="cms-btn cms-btn-sm cms-btn-danger"
                      onClick={async () => {
                        if (window.confirm(`Delete category "${cat.name}"?`)) {
                          await deleteCollectionItem('work_categories', cat.id, actorEmail);
                          showToast('success', 'Category removed.');
                        }
                      }}
                    >
                      ×
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Portfolio Works ({sortedWorks.length}) — Drag to Reorder</h3>
            <button
              type="button"
              className="cms-btn cms-btn-primary"
              onClick={() =>
                setWorkForm({
                  id: makeId('work'),
                  category_id: sortedCats[0]?.id || null,
                  title: '',
                  client_name: '',
                  description: '',
                  video_id: snapshot.videos[0]?.id || null,
                  custom_thumbnail_url: '',
                  vertical: true,
                  aspect_ratio: '9:16',
                  player_config: {},
                  featured: true,
                  published: true,
                  sort_order: sortedWorks.length,
                })
              }
            >
              + Add Work
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {sortedWorks.map((wk, idx) => {
              const cat = sortedCats.find((c) => c.id === wk.category_id);
              const vid = snapshot.videos.find((v) => v.id === wk.video_id);
              const thumb = wk.custom_thumbnail_url || vid?.custom_thumbnail_url || vid?.thumbnail_url;
              return (
                <div
                  key={wk.id}
                  className="cms-row"
                  draggable
                  onDragStart={() => setDragIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (dragIdx !== null) void reorderRows('works', sortedWorks, dragIdx, idx);
                    setDragIdx(null);
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {thumb && (
                      <img src={thumb} alt={wk.title} style={{ width: '56px', height: '42px', objectFit: 'cover', borderRadius: '6px' }} />
                    )}
                    <div>
                      <div style={{ fontWeight: 600 }}>{wk.title}</div>
                      <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>
                        {cat?.name || 'Uncategorized'} · {wk.aspect_ratio} · Video: {vid?.title || 'Unlinked'}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <button type="button" className="cms-btn cms-btn-sm" onClick={() => setWorkForm(wk)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="cms-btn cms-btn-sm"
                      onClick={() => upsertCollectionItem('works', { ...wk, published: !wk.published }, actorEmail)}
                    >
                      {wk.published ? 'Published' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      className="cms-btn cms-btn-sm cms-btn-danger"
                      onClick={async () => {
                        if (window.confirm(`Delete work "${wk.title}"?`)) {
                          await deleteCollectionItem('works', wk.id, actorEmail);
                          showToast('success', 'Work deleted.');
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {workForm && (
          <div className="cms-modal-backdrop" onClick={() => setWorkForm(null)}>
            <div className="cms-modal" onClick={(e) => e.stopPropagation()}>
              <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit Work</h3>
              <div className="cms-grid-2">
                <div className="cms-field">
                  <label className="cms-label">Work Title *</label>
                  <input className="cms-input" value={workForm.title || ''} onChange={(e) => setWorkForm({ ...workForm, title: e.target.value })} />
                </div>
                <div className="cms-field">
                  <label className="cms-label">Client Name</label>
                  <input className="cms-input" value={workForm.client_name || ''} onChange={(e) => setWorkForm({ ...workForm, client_name: e.target.value })} />
                </div>
                <div className="cms-field">
                  <label className="cms-label">Category</label>
                  <select className="cms-select" value={workForm.category_id || ''} onChange={(e) => setWorkForm({ ...workForm, category_id: e.target.value || null })}>
                    <option value="">Uncategorized</option>
                    {sortedCats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="cms-field">
                  <label className="cms-label">Pick Video from Wistia Media Library</label>
                  <select className="cms-select" value={workForm.video_id || ''} onChange={(e) => setWorkForm({ ...workForm, video_id: e.target.value || null })}>
                    <option value="">Select video...</option>
                    {snapshot.videos.map((v) => <option key={v.id} value={v.id}>{v.title}</option>)}
                  </select>
                </div>
                <div className="cms-field">
                  <label className="cms-label">Aspect Ratio</label>
                  <select
                    className="cms-select"
                    value={workForm.aspect_ratio || '9:16'}
                    onChange={(e) =>
                      setWorkForm({
                        ...workForm,
                        aspect_ratio: e.target.value as AspectRatio,
                        vertical: e.target.value === '9:16' || e.target.value === '3:4',
                      })
                    }
                  >
                    <option value="9:16">9:16 Vertical Reel</option>
                    <option value="3:4">3:4 Portrait</option>
                    <option value="16:9">16:9 Widescreen</option>
                    <option value="1:1">1:1 Square</option>
                  </select>
                </div>
                <div className="cms-field">
                  <label className="cms-label">Custom Cropped Thumbnail (WebP)</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const ar = workForm.aspect_ratio === '16:9' ? 16 / 9 : workForm.aspect_ratio === '1:1' ? 1 : 3 / 4;
                      const asset = await uploadWebPImage(
                        f,
                        { bucket: 'thumbnails', crop: { aspectRatio: ar, zoom: cropZoom, offsetX: cropX, offsetY: cropY } },
                        actorEmail
                      );
                      setWorkForm({ ...workForm, custom_thumbnail_url: asset.url });
                      showToast('success', 'Cropped WebP thumbnail uploaded.');
                    }}
                  />
                  <div style={{ display: 'flex', gap: '8px', marginTop: '6px', fontSize: '11px' }}>
                    <label>Zoom {cropZoom.toFixed(1)}x <input type="range" min={1} max={2.5} step={0.1} value={cropZoom} onChange={(e) => setCropZoom(Number(e.target.value))} /></label>
                    <label>X <input type="range" min={-1} max={1} step={0.1} value={cropX} onChange={(e) => setCropX(Number(e.target.value))} /></label>
                    <label>Y <input type="range" min={-1} max={1} step={0.1} value={cropY} onChange={(e) => setCropY(Number(e.target.value))} /></label>
                  </div>
                </div>
              </div>
              <div className="cms-field">
                <label className="cms-label">Description</label>
                <textarea className="cms-textarea" rows={2} value={workForm.description || ''} onChange={(e) => setWorkForm({ ...workForm, description: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                <label><input type="checkbox" checked={Boolean(workForm.published)} onChange={(e) => setWorkForm({ ...workForm, published: e.target.checked })} /> Published</label>
                <label><input type="checkbox" checked={Boolean(workForm.featured)} onChange={(e) => setWorkForm({ ...workForm, featured: e.target.checked })} /> Featured</label>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button type="button" className="cms-btn" onClick={() => setWorkForm(null)}>Cancel</button>
                <button
                  type="button"
                  className="cms-btn cms-btn-primary"
                  onClick={async () => {
                    if (!workForm.title?.trim()) return showToast('error', 'Title is required.');
                    await upsertCollectionItem('works', workForm as WorkItem, actorEmail);
                    setWorkForm(null);
                    showToast('success', 'Work saved.');
                  }}
                >
                  Save Work
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (section === 'packages') {
    const sorted = [...snapshot.packages].sort((a, b) => a.sort_order - b.sort_order);
    return (
      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Packages ({sorted.length})</h3>
          <button
            type="button"
            className="cms-btn cms-btn-primary"
            onClick={() => {
              setPkgFeaturesText('8 edited reels\n48h turnaround');
              setPkgForm({
                id: makeId('pkg'),
                name: '',
                price_label: '₹15,000',
                billing_note: '/ month',
                description: '',
                features: [],
                video_id: null,
                cta_label: 'Book Package',
                featured: false,
                published: true,
                sort_order: sorted.length,
              });
            }}
          >
            + Add Package
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {sorted.map((p, idx) => (
            <div
              key={p.id}
              className="cms-row"
              draggable
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null) void reorderRows('packages', sorted, dragIdx, idx);
                setDragIdx(null);
              }}
            >
              <div>
                <div style={{ fontWeight: 600 }}>{p.name} — <span style={{ color: 'var(--cms-gold)' }}>{p.price_label}</span></div>
                <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{p.features.length} features · {p.billing_note}</div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  className="cms-btn cms-btn-sm"
                  onClick={() => {
                    setPkgFeaturesText((p.features || []).join('\n'));
                    setPkgForm(p);
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="cms-btn cms-btn-sm cms-btn-danger"
                  onClick={() => deleteCollectionItem('packages', p.id, actorEmail)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {pkgForm && (
          <div className="cms-modal-backdrop" onClick={() => setPkgForm(null)}>
            <div className="cms-modal" onClick={(e) => e.stopPropagation()}>
              <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit Package</h3>
              <div className="cms-grid-2">
                <div className="cms-field"><label className="cms-label">Name *</label><input className="cms-input" value={pkgForm.name || ''} onChange={(e) => setPkgForm({ ...pkgForm, name: e.target.value })} /></div>
                <div className="cms-field"><label className="cms-label">Price Label</label><input className="cms-input" value={pkgForm.price_label || ''} onChange={(e) => setPkgForm({ ...pkgForm, price_label: e.target.value })} /></div>
                <div className="cms-field"><label className="cms-label">Billing Note</label><input className="cms-input" value={pkgForm.billing_note || ''} onChange={(e) => setPkgForm({ ...pkgForm, billing_note: e.target.value })} /></div>
                <div className="cms-field">
                  <label className="cms-label">Sample Video</label>
                  <select className="cms-select" value={pkgForm.video_id || ''} onChange={(e) => setPkgForm({ ...pkgForm, video_id: e.target.value || null })}>
                    <option value="">None</option>
                    {snapshot.videos.map((v) => <option key={v.id} value={v.id}>{v.title}</option>)}
                  </select>
                </div>
              </div>
              <div className="cms-field">
                <label className="cms-label">Features (one per line)</label>
                <textarea className="cms-textarea" rows={4} value={pkgFeaturesText} onChange={(e) => setPkgFeaturesText(e.target.value)} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button type="button" className="cms-btn" onClick={() => setPkgForm(null)}>Cancel</button>
                <button
                  type="button"
                  className="cms-btn cms-btn-primary"
                  onClick={async () => {
                    if (!pkgForm.name?.trim()) return showToast('error', 'Package name required.');
                    await upsertCollectionItem(
                      'packages',
                      {
                        ...(pkgForm as PackageItem),
                        features: pkgFeaturesText.split('\n').map((l) => l.trim()).filter(Boolean),
                      },
                      actorEmail
                    );
                    setPkgForm(null);
                    showToast('success', 'Package saved.');
                  }}
                >
                  Save Package
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (section === 'testimonials') {
    const sorted = [...snapshot.testimonials].sort((a, b) => a.sort_order - b.sort_order);
    return (
      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Testimonials ({sorted.length}) — Powers Portfolio &amp; 3D Hall</h3>
          <button
            type="button"
            className="cms-btn cms-btn-primary"
            onClick={() =>
              setTestForm({
                id: makeId('test'),
                client_name: '',
                client_role: '',
                brand: '',
                quote: '',
                video_id: snapshot.videos[0]?.id || null,
                video_type: 'upload',
                video_url: '',
                thumbnail_url: snapshot.videos[0]?.thumbnail_url || '',
                year: new Date().getFullYear(),
                rating: 5,
                featured: false,
                published: true,
                sort_order: sorted.length,
                player_config: {},
                created_at: new Date().toISOString(),
              })
            }
          >
            + Add Testimonial
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {sorted.map((t, idx) => {
            const linkedVid = snapshot.videos.find((v) => v.id === t.video_id);
            const thumb = t.thumbnail_url || linkedVid?.custom_thumbnail_url || linkedVid?.thumbnail_url;
            return (
              <div
                key={t.id}
                className="cms-row"
                draggable
                onDragStart={() => setDragIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragIdx !== null) void reorderRows('testimonials', sorted, dragIdx, idx);
                  setDragIdx(null);
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {thumb && <img src={thumb} alt={t.client_name} style={{ width: '44px', height: '58px', objectFit: 'cover', borderRadius: '6px' }} />}
                  <div>
                    <div style={{ fontWeight: 600 }}>{t.client_name} {t.featured ? '★ Featured' : ''}</div>
                    <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>
                      {t.brand || t.client_role} · {t.year || ''} · Video: {linkedVid?.title || t.video_url || 'None'}
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <button type="button" className="cms-btn cms-btn-sm" onClick={() => setTestForm(t)}>Edit</button>
                  <button
                    type="button"
                    className="cms-btn cms-btn-sm"
                    onClick={() => upsertCollectionItem('testimonials', { ...t, published: !t.published }, actorEmail)}
                  >
                    {t.published ? 'Published' : 'Hidden'}
                  </button>
                  <button
                    type="button"
                    className="cms-btn cms-btn-sm cms-btn-danger"
                    onClick={() => {
                      if (window.confirm(`Delete "${t.client_name}"?`)) void deleteCollectionItem('testimonials', t.id, actorEmail);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {testForm && (
          <div className="cms-modal-backdrop" onClick={() => setTestForm(null)}>
            <div className="cms-modal" onClick={(e) => e.stopPropagation()}>
              <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit Testimonial + 3D Wall Label Preview</h3>
              <div className="cms-grid-2">
                <div>
                  <div className="cms-field"><label className="cms-label">Client Name *</label><input className="cms-input" value={testForm.client_name || ''} onChange={(e) => setTestForm({ ...testForm, client_name: e.target.value })} /></div>
                  <div className="cms-field"><label className="cms-label">Role</label><input className="cms-input" value={testForm.client_role || ''} onChange={(e) => setTestForm({ ...testForm, client_role: e.target.value })} /></div>
                  <div className="cms-field"><label className="cms-label">Brand / Hospital</label><input className="cms-input" value={testForm.brand || ''} onChange={(e) => setTestForm({ ...testForm, brand: e.target.value })} /></div>
                  <div className="cms-field">
                    <label className="cms-label">Attach Wistia Video</label>
                    <select
                      className="cms-select"
                      value={testForm.video_id || ''}
                      onChange={(e) => {
                        const vid = snapshot.videos.find((v) => v.id === e.target.value);
                        setTestForm({
                          ...testForm,
                          video_id: e.target.value || null,
                          thumbnail_url: testForm.thumbnail_url || vid?.custom_thumbnail_url || vid?.thumbnail_url || '',
                        });
                      }}
                    >
                      <option value="">Use external URL instead</option>
                      {snapshot.videos.map((v) => <option key={v.id} value={v.id}>{v.title}</option>)}
                    </select>
                  </div>
                  <div className="cms-field"><label className="cms-label">Quote</label><textarea className="cms-textarea" rows={3} value={testForm.quote || ''} onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })} /></div>
                </div>
                <div>
                  <div className="cms-label" style={{ marginBottom: '6px' }}>3:4 Portrait Thumbnail &amp; 3D Wall Label</div>
                  {testForm.thumbnail_url && (
                    <img src={testForm.thumbnail_url} alt="Thumb preview" style={{ width: '140px', aspectRatio: '3 / 4', objectFit: 'cover', borderRadius: '8px', border: '3px solid #B8893E', marginBottom: '10px' }} />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const asset = await uploadWebPImage(f, { bucket: 'thumbnails', crop: { aspectRatio: 3 / 4 } }, actorEmail);
                      setTestForm({ ...testForm, thumbnail_url: asset.url });
                      showToast('success', 'Uploaded 3:4 WebP thumbnail.');
                    }}
                  />
                  <canvas ref={wallPreviewCanvasRef} width={640} height={260} style={{ width: '100%', background: '#2C2933', borderRadius: '8px', marginTop: '10px' }} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '12px' }}>
                <button type="button" className="cms-btn" onClick={() => setTestForm(null)}>Cancel</button>
                <button
                  type="button"
                  className="cms-btn cms-btn-primary"
                  onClick={async () => {
                    if (!testForm.client_name?.trim()) return showToast('error', 'Client name is required.');
                    await upsertCollectionItem('testimonials', testForm as CmsTestimonial, actorEmail);
                    setTestForm(null);
                    showToast('success', 'Testimonial saved.');
                  }}
                >
                  Save Testimonial
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // About & Stats
  const sortedAbout = [...snapshot.about_blocks].sort((a, b) => a.sort_order - b.sort_order);
  const sortedStats = [...snapshot.stats].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">About &amp; Experience Blocks ({sortedAbout.length})</h3>
          <button
            type="button"
            className="cms-btn cms-btn-primary"
            onClick={() => {
              setAboutBulletsText('');
              setAboutToolsText('DaVinci Resolve, Premiere Pro');
              setAboutForm({
                id: makeId('exp'),
                kind: 'experience',
                role: '',
                company: '',
                dates: '2025–Present',
                summary: '',
                bullets: [],
                tools: [],
                image_url: '',
                video_id: null,
                published: true,
                sort_order: sortedAbout.length,
              });
            }}
          >
            + Add Block
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {sortedAbout.map((ab) => (
            <div key={ab.id} className="cms-row">
              <div>
                <div style={{ fontWeight: 600 }}>{ab.role} <span style={{ color: 'var(--cms-muted)' }}>· {ab.dates}</span></div>
                <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{ab.company}</div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  className="cms-btn cms-btn-sm"
                  onClick={() => {
                    setAboutBulletsText((ab.bullets || []).join('\n'));
                    setAboutToolsText((ab.tools || []).join(', '));
                    setAboutForm(ab);
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="cms-btn cms-btn-sm cms-btn-danger"
                  onClick={() => deleteCollectionItem('about_blocks', ab.id, actorEmail)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Impact Numbers ({sortedStats.length})</h3>
          <button
            type="button"
            className="cms-btn cms-btn-primary"
            onClick={() =>
              setStatForm({ id: makeId('stat'), value: 100, suffix: '+', label: 'New Metric', published: true, sort_order: sortedStats.length })
            }
          >
            + Add Stat
          </button>
        </div>
        <div className="cms-grid-3">
          {sortedStats.map((st) => (
            <div key={st.id} className="cms-row">
              <div>
                <strong style={{ fontSize: '20px', color: 'var(--cms-gold)' }}>{st.value}{st.suffix}</strong>
                <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{st.label}</div>
              </div>
              <div style={{ display: 'flex', gap: '4px' }}>
                <button type="button" className="cms-btn cms-btn-sm" onClick={() => setStatForm(st)}>Edit</button>
                <button type="button" className="cms-btn cms-btn-sm cms-btn-danger" onClick={() => deleteCollectionItem('stats', st.id, actorEmail)}>×</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {aboutForm && (
        <div className="cms-modal-backdrop" onClick={() => setAboutForm(null)}>
          <div className="cms-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit About / Experience Block</h3>
            <div className="cms-grid-2">
              <div className="cms-field"><label className="cms-label">Role / Heading *</label><input className="cms-input" value={aboutForm.role || ''} onChange={(e) => setAboutForm({ ...aboutForm, role: e.target.value })} /></div>
              <div className="cms-field"><label className="cms-label">Company</label><input className="cms-input" value={aboutForm.company || ''} onChange={(e) => setAboutForm({ ...aboutForm, company: e.target.value })} /></div>
              <div className="cms-field"><label className="cms-label">Dates</label><input className="cms-input" value={aboutForm.dates || ''} onChange={(e) => setAboutForm({ ...aboutForm, dates: e.target.value })} /></div>
              <div className="cms-field"><label className="cms-label">Tools (comma separated)</label><input className="cms-input" value={aboutToolsText} onChange={(e) => setAboutToolsText(e.target.value)} /></div>
            </div>
            <div className="cms-field"><label className="cms-label">Highlights (one per line)</label><textarea className="cms-textarea" rows={3} value={aboutBulletsText} onChange={(e) => setAboutBulletsText(e.target.value)} /></div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" className="cms-btn" onClick={() => setAboutForm(null)}>Cancel</button>
              <button
                type="button"
                className="cms-btn cms-btn-primary"
                onClick={async () => {
                  await upsertCollectionItem(
                    'about_blocks',
                    {
                      ...(aboutForm as AboutBlock),
                      bullets: aboutBulletsText.split('\n').map((l) => l.trim()).filter(Boolean),
                      tools: aboutToolsText.split(',').map((t) => t.trim()).filter(Boolean),
                    },
                    actorEmail
                  );
                  setAboutForm(null);
                  showToast('success', 'About block saved.');
                }}
              >
                Save Block
              </button>
            </div>
          </div>
        </div>
      )}

      {statForm && (
        <div className="cms-modal-backdrop" onClick={() => setStatForm(null)}>
          <div className="cms-modal" style={{ maxWidth: '420px' }} onClick={(e) => e.stopPropagation()}>
            <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Edit Stat</h3>
            <div className="cms-field"><label className="cms-label">Value</label><input type="number" className="cms-input" value={statForm.value ?? 0} onChange={(e) => setStatForm({ ...statForm, value: Number(e.target.value) })} /></div>
            <div className="cms-field"><label className="cms-label">Suffix</label><input className="cms-input" value={statForm.suffix || ''} onChange={(e) => setStatForm({ ...statForm, suffix: e.target.value })} /></div>
            <div className="cms-field"><label className="cms-label">Label</label><input className="cms-input" value={statForm.label || ''} onChange={(e) => setStatForm({ ...statForm, label: e.target.value })} /></div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
              <button type="button" className="cms-btn" onClick={() => setStatForm(null)}>Cancel</button>
              <button
                type="button"
                className="cms-btn cms-btn-primary"
                onClick={async () => {
                  await upsertCollectionItem('stats', statForm as StatItem, actorEmail);
                  setStatForm(null);
                  showToast('success', 'Stat saved.');
                }}
              >
                Save Stat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
