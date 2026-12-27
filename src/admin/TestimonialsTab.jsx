import React, { useEffect, useState } from 'react';
import {
  loadCollectionData,
  makeId,
  moveArrayItem,
  saveCollectionData,
  uploadAdminFile,
} from './adminService';
import { SEED_TESTIMONIALS } from '../data/seed';
import { isValidVideoLink } from '../lib/youtube';

export default function TestimonialsTab({ onDirtyChange, onStatus, registerSave }) {
  const [items, setItems] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const data = await loadCollectionData('testimonials', SEED_TESTIMONIALS);
        if (!active) return;
        setItems(data);
        onDirtyChange(false);
      } catch (err) {
        onStatus('error', err.message || 'Failed to load testimonials.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const markDirty = () => onDirtyChange(true);

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: makeId('test'),
        clientName: 'Client Name',
        business: 'Business / Role',
        quote: '',
        stars: 5,
        videoUrl: '',
        posterUrl: '',
        imageUrl: '',
        vertical: true,
        featured: false,
        duration: '',
        order: prev.length,
      },
    ]);
    markDirty();
  };

  const updateItem = (id, patch) => {
    setItems((prev) =>
      prev.map((t) => {
        if (t.id === id) return { ...t, ...patch };
        if (patch.featured === true) return { ...t, featured: false };
        return t;
      })
    );
    markDirty();
  };

  const handleFileUpload = async (id, field, folder, file) => {
    if (!file) return;
    const key = `${id}-${field}`;
    setUploadProgress((p) => ({ ...p, [key]: 1 }));
    try {
      const url = await uploadAdminFile(file, folder, (pct) => {
        setUploadProgress((p) => ({ ...p, [key]: pct }));
      });
      updateItem(id, { [field]: url });
      onStatus('info', 'File uploaded. Click Save changes to publish.');
    } catch (err) {
      onStatus('error', err.message || 'Upload failed.');
    } finally {
      setUploadProgress((p) => {
        const copy = { ...p };
        delete copy[key];
        return copy;
      });
    }
  };

  const handleSave = async () => {
    for (const item of items) {
      if (!item.clientName || !item.clientName.trim()) {
        onStatus('error', 'Every testimonial needs a client name.');
        return false;
      }
      if (item.videoUrl && item.videoUrl.trim() && !isValidVideoLink(item.videoUrl)) {
        onStatus('error', `Invalid video link on "${item.clientName}".`);
        return false;
      }
    }

    setSaving(true);
    try {
      const saved = await saveCollectionData('testimonials', items);
      setItems(saved);
      onDirtyChange(false);
      onStatus('success', 'Saved, live on your website.');
      return true;
    } catch (err) {
      onStatus('error', err.message || 'Failed to save testimonials.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    registerSave(handleSave);
  });

  if (loading) return <p className="adm-hint">Loading testimonials...</p>;

  return (
    <div className="adm-stack">
      <div className="adm-panel-card">
        <div className="adm-row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Testimonials ({items.length})</h2>
          <button type="button" className="adm-btn adm-btn--gold" onClick={addItem}>
            + Add Testimonial
          </button>
        </div>

        <div className="adm-stack">
          {items.map((item, idx) => {
            const vidPct = uploadProgress[`${item.id}-videoUrl`];
            return (
              <div key={item.id} className="adm-panel-card" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <div className="adm-row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
                  <strong>{item.clientName || `Testimonial #${idx + 1}`}</strong>
                  <div className="adm-row">
                    <button
                      type="button"
                      className="adm-btn adm-btn--sm"
                      disabled={idx === 0}
                      onClick={() => {
                        setItems((prev) => moveArrayItem(prev, idx, -1));
                        markDirty();
                      }}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="adm-btn adm-btn--sm"
                      disabled={idx === items.length - 1}
                      onClick={() => {
                        setItems((prev) => moveArrayItem(prev, idx, 1));
                        markDirty();
                      }}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="adm-btn adm-btn--sm adm-btn--danger"
                      onClick={() => {
                        setItems((prev) => prev.filter((t) => t.id !== item.id));
                        markDirty();
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label className="adm-label">Client Name</label>
                    <input
                      type="text"
                      className="adm-input"
                      value={item.clientName}
                      onChange={(e) => updateItem(item.id, { clientName: e.target.value })}
                    />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Business / Role</label>
                    <input
                      type="text"
                      className="adm-input"
                      value={item.business || ''}
                      onChange={(e) => updateItem(item.id, { business: e.target.value })}
                    />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Stars (1–5)</label>
                    <select
                      className="adm-select"
                      value={item.stars || 5}
                      onChange={(e) => updateItem(item.id, { stars: Number(e.target.value) })}
                    >
                      {[5, 4, 3, 2, 1].map((s) => (
                        <option key={s} value={s}>
                          {s} Stars
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Duration (optional, e.g. 0:42)</label>
                    <input
                      type="text"
                      className="adm-input"
                      value={item.duration || ''}
                      onChange={(e) => updateItem(item.id, { duration: e.target.value })}
                    />
                  </div>
                </div>

                <div className="adm-field">
                  <label className="adm-label">Quote</label>
                  <textarea
                    rows={2}
                    className="adm-textarea"
                    value={item.quote || ''}
                    onChange={(e) => updateItem(item.id, { quote: e.target.value })}
                  />
                </div>

                <div className="adm-grid-2">
                  <div className="adm-field">
                    <label className="adm-label">Video Link (YouTube or .mp4 URL)</label>
                    <input
                      type="text"
                      className="adm-input"
                      placeholder="https://youtube.com/... or Storage URL"
                      value={item.videoUrl || ''}
                      onChange={(e) => updateItem(item.id, { videoUrl: e.target.value })}
                    />
                  </div>
                  <div className="adm-field">
                    <label className="adm-label">Upload .mp4 Video (max 100 MB)</label>
                    <input
                      type="file"
                      accept="video/mp4"
                      className="adm-input"
                      onChange={(e) =>
                        handleFileUpload(item.id, 'videoUrl', 'testimonials', e.target.files?.[0])
                      }
                    />
                    {typeof vidPct === 'number' && (
                      <div className="adm-hint" style={{ marginTop: 4 }}>
                        Uploading: {vidPct}%
                      </div>
                    )}
                  </div>

                  <div className="adm-field">
                    <label className="adm-label">Poster Image URL or Upload</label>
                    <input
                      type="text"
                      className="adm-input"
                      value={item.posterUrl || ''}
                      onChange={(e) => updateItem(item.id, { posterUrl: e.target.value })}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      className="adm-input"
                      style={{ marginTop: 6 }}
                      onChange={(e) =>
                        handleFileUpload(item.id, 'posterUrl', 'posters', e.target.files?.[0])
                      }
                    />
                  </div>

                  <div className="adm-field">
                    <label className="adm-label">DM Screenshot Image URL or Upload</label>
                    <input
                      type="text"
                      className="adm-input"
                      value={item.imageUrl || ''}
                      onChange={(e) => updateItem(item.id, { imageUrl: e.target.value })}
                    />
                    <input
                      type="file"
                      accept="image/*"
                      className="adm-input"
                      style={{ marginTop: 6 }}
                      onChange={(e) =>
                        handleFileUpload(item.id, 'imageUrl', 'screenshots', e.target.files?.[0])
                      }
                    />
                  </div>
                </div>

                <div className="adm-row">
                  <label className="adm-checkbox">
                    <input
                      type="checkbox"
                      checked={item.vertical !== false}
                      onChange={(e) => updateItem(item.id, { vertical: e.target.checked })}
                    />
                    <span>Vertical (9:16)</span>
                  </label>
                  <label className="adm-checkbox">
                    <input
                      type="checkbox"
                      checked={Boolean(item.featured)}
                      onChange={(e) => updateItem(item.id, { featured: e.target.checked })}
                    />
                    <span>Featured at top (only one)</span>
                  </label>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="adm-tab-footer">
        <button type="button" className="adm-btn adm-btn--gold" disabled={saving} onClick={handleSave}>
          {saving ? 'Saving...' : 'Save changes'}
        </button>
      </div>
    </div>
  );
}
