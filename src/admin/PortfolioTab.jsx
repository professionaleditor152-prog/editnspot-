import React, { useEffect, useState } from 'react';
import {
  loadCollectionData,
  makeId,
  moveArrayItem,
  savePortfolioData,
} from './adminService';
import { SEED_CATEGORIES, SEED_VIDEOS_BY_CAT } from '../data/seed';
import { getYouTubeId, isValidVideoLink, placeholderThumb, thumbOf } from '../lib/youtube';

export default function PortfolioTab({ onDirtyChange, onStatus, registerSave }) {
  const [categories, setCategories] = useState([]);
  const [videosByCat, setVideosByCat] = useState({});
  const [removedCatIds, setRemovedCatIds] = useState([]);
  const [selectedCatId, setSelectedCatId] = useState('');
  const [bulkText, setBulkText] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const cats = await loadCollectionData('portfolio', SEED_CATEGORIES);
        const vidsMap = {};
        for (const cat of cats) {
          const fallbackVids = SEED_VIDEOS_BY_CAT[cat.id] || [];
          vidsMap[cat.id] = await loadCollectionData(`portfolio/${cat.id}/videos`, fallbackVids);
        }
        if (!active) return;
        setCategories(cats);
        setVideosByCat(vidsMap);
        setSelectedCatId(cats[0]?.id || '');
        onDirtyChange(false);
      } catch (err) {
        onStatus('error', err.message || 'Failed to load portfolio.');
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

  const selectedCat = categories.find((c) => c.id === selectedCatId) || categories[0] || null;
  const selectedVideos = selectedCat ? videosByCat[selectedCat.id] || [] : [];

  const handleAddCategory = () => {
    const id = makeId('cat');
    const nextCat = {
      id,
      name: `New Category ${categories.length + 1}`,
      order: categories.length,
      videoCount: 0,
      firstVideoUrl: '',
    };
    setCategories((prev) => [...prev, nextCat]);
    setVideosByCat((prev) => ({ ...prev, [id]: [] }));
    setSelectedCatId(id);
    markDirty();
  };

  const handleRenameCategory = (catId, name) => {
    setCategories((prev) => prev.map((c) => (c.id === catId ? { ...c, name } : c)));
    markDirty();
  };

  const handleDeleteCategory = (catId) => {
    const target = categories.find((c) => c.id === catId);
    if (!window.confirm(`Delete category "${target?.name || 'Untitled'}" and all its videos?`)) {
      return;
    }
    const next = categories.filter((c) => c.id !== catId);
    setCategories(next);
    setRemovedCatIds((prev) => [...prev, catId]);
    setVideosByCat((prev) => {
      const copy = { ...prev };
      delete copy[catId];
      return copy;
    });
    if (selectedCatId === catId) {
      setSelectedCatId(next[0]?.id || '');
    }
    markDirty();
  };

  const handleMoveCategory = (index, delta) => {
    setCategories((prev) => moveArrayItem(prev, index, delta));
    markDirty();
  };

  const handleAddVideo = () => {
    if (!selectedCat) return;
    const list = videosByCat[selectedCat.id] || [];
    const nextVid = {
      id: makeId('vid'),
      title: `Video ${list.length + 1}`,
      url: '',
      vertical: false,
      order: list.length,
    };
    setVideosByCat((prev) => ({
      ...prev,
      [selectedCat.id]: [...list, nextVid],
    }));
    markDirty();
  };

  const handleUpdateVideo = (vidId, patch) => {
    if (!selectedCat) return;
    setVideosByCat((prev) => ({
      ...prev,
      [selectedCat.id]: (prev[selectedCat.id] || []).map((v) =>
        v.id === vidId ? { ...v, ...patch } : v
      ),
    }));
    markDirty();
  };

  const handleMoveVideo = (index, delta) => {
    if (!selectedCat) return;
    setVideosByCat((prev) => ({
      ...prev,
      [selectedCat.id]: moveArrayItem(prev[selectedCat.id] || [], index, delta),
    }));
    markDirty();
  };

  const handleDeleteVideo = (vidId) => {
    if (!selectedCat) return;
    setVideosByCat((prev) => ({
      ...prev,
      [selectedCat.id]: (prev[selectedCat.id] || []).filter((v) => v.id !== vidId),
    }));
    markDirty();
  };

  const handleBulkAdd = () => {
    if (!selectedCat || !bulkText.trim()) return;
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (!lines.length) return;

    const existing = videosByCat[selectedCat.id] || [];
    const created = lines.map((line, idx) => ({
      id: makeId('vid'),
      title: `Video ${existing.length + idx + 1}`,
      url: line,
      vertical: false,
      order: existing.length + idx,
    }));

    setVideosByCat((prev) => ({
      ...prev,
      [selectedCat.id]: [...existing, ...created],
    }));
    setBulkText('');
    markDirty();
  };

  const handleLoadStarter = () => {
    const starterCats = structuredClone(SEED_CATEGORIES);
    const starterVids = structuredClone(SEED_VIDEOS_BY_CAT);
    setCategories(starterCats);
    setVideosByCat(starterVids);
    setSelectedCatId(starterCats[0]?.id || '');
    markDirty();
    onStatus('info', 'Starter 12 categories loaded into draft. Click Save changes to publish.');
  };

  const handleSave = async () => {
    for (const cat of categories) {
      if (!cat.name || !cat.name.trim()) {
        onStatus('error', 'Every category must have a name.');
        return false;
      }
      const vids = videosByCat[cat.id] || [];
      for (const v of vids) {
        if (!v.title || !v.title.trim()) {
          onStatus('error', `Every video in "${cat.name}" needs a title.`);
          return false;
        }
        if (v.url && v.url.trim() && !isValidVideoLink(v.url)) {
          onStatus('error', `Invalid YouTube link on "${v.title}" in "${cat.name}".`);
          return false;
        }
      }
    }

    setSaving(true);
    try {
      const saved = await savePortfolioData(categories, videosByCat, removedCatIds);
      setCategories(saved.categories);
      setVideosByCat(saved.videosByCat);
      setRemovedCatIds([]);
      onDirtyChange(false);
      onStatus('success', 'Saved, live on your website.');
      return true;
    } catch (err) {
      onStatus('error', err.message || 'Save failed. Your draft is still intact.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    registerSave(handleSave);
  });

  if (loading) {
    return <p className="adm-hint">Loading portfolio...</p>;
  }

  return (
    <div>
      <div className="adm-portfolio-layout">
        <div className="adm-panel-card">
          <div className="adm-row" style={{ justifyContent: 'space-between' }}>
            <h2 style={{ margin: 0, fontSize: 17 }}>Categories ({categories.length})</h2>
            <button type="button" className="adm-btn adm-btn--gold adm-btn--sm" onClick={handleAddCategory}>
              + Add category
            </button>
          </div>

          {categories.length === 0 && (
            <div style={{ marginTop: 14 }}>
              <p className="adm-hint">No categories yet.</p>
              <button type="button" className="adm-btn adm-btn--gold" onClick={handleLoadStarter}>
                Load starter 12 categories
              </button>
            </div>
          )}

          <div className="adm-cat-list">
            {categories.map((cat, idx) => {
              const count = (videosByCat[cat.id] || []).length;
              const isSelected = cat.id === selectedCat?.id;
              return (
                <div key={cat.id} className="adm-row" style={{ gap: 6, flexWrap: 'nowrap' }}>
                  <button
                    type="button"
                    className={`adm-cat-item ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedCatId(cat.id)}
                  >
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {cat.name || 'Untitled'}
                    </span>
                    <span className="adm-cat-count">{count}</span>
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn--sm"
                    disabled={idx === 0}
                    onClick={() => handleMoveCategory(idx, -1)}
                    aria-label={`Move ${cat.name} up`}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn--sm"
                    disabled={idx === categories.length - 1}
                    onClick={() => handleMoveCategory(idx, 1)}
                    aria-label={`Move ${cat.name} down`}
                  >
                    ↓
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="adm-panel-card">
          {selectedCat ? (
            <>
              <div className="adm-row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
                <div style={{ flex: '1 1 260px' }}>
                  <label className="adm-label" htmlFor="adm-cat-name">
                    Category Name (updates tabs &amp; 3D ring)
                  </label>
                  <input
                    id="adm-cat-name"
                    type="text"
                    className="adm-input"
                    value={selectedCat.name}
                    onChange={(e) => handleRenameCategory(selectedCat.id, e.target.value)}
                  />
                </div>
                <div className="adm-row" style={{ marginTop: 18 }}>
                  <button type="button" className="adm-btn adm-btn--gold" onClick={handleAddVideo}>
                    + Add video
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn--danger"
                    onClick={() => handleDeleteCategory(selectedCat.id)}
                  >
                    Delete category
                  </button>
                </div>
              </div>

              <p className="adm-hint">
                The first video with a valid link is the one shown in the 3D ring.
              </p>

              <div className="adm-stack">
                {selectedVideos.map((vid, idx) => {
                  const hasUrl = Boolean(vid.url && vid.url.trim());
                  const validYt = !hasUrl || Boolean(getYouTubeId(vid.url));
                  const thumb = thumbOf(vid.url) || placeholderThumb('Add video link');

                  return (
                    <div key={vid.id} className="adm-video-row">
                      <img src={thumb} alt={vid.title} className="adm-video-thumb" />

                      <div className="adm-stack" style={{ gap: 10 }}>
                        <div>
                          <label className="adm-label">Video Title</label>
                          <input
                            type="text"
                            className="adm-input"
                            value={vid.title}
                            onChange={(e) => handleUpdateVideo(vid.id, { title: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="adm-label">YouTube Link or ID</label>
                          <input
                            type="text"
                            className="adm-input"
                            placeholder="https://youtube.com/shorts/... or youtu.be/..."
                            value={vid.url}
                            onChange={(e) => handleUpdateVideo(vid.id, { url: e.target.value })}
                          />
                          {!validYt && (
                            <div className="adm-error-text">Not a valid YouTube link</div>
                          )}
                        </div>
                        <label className="adm-checkbox">
                          <input
                            type="checkbox"
                            checked={Boolean(vid.vertical)}
                            onChange={(e) => handleUpdateVideo(vid.id, { vertical: e.target.checked })}
                          />
                          <span>Vertical (9:16 reel)</span>
                        </label>
                      </div>

                      <div className="adm-row" style={{ flexDirection: 'column', gap: 6 }}>
                        <button
                          type="button"
                          className="adm-btn adm-btn--sm"
                          disabled={idx === 0}
                          onClick={() => handleMoveVideo(idx, -1)}
                          aria-label="Move video up"
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="adm-btn adm-btn--sm"
                          disabled={idx === selectedVideos.length - 1}
                          onClick={() => handleMoveVideo(idx, 1)}
                          aria-label="Move video down"
                        >
                          ↓
                        </button>
                        <button
                          type="button"
                          className="adm-btn adm-btn--sm adm-btn--danger"
                          onClick={() => handleDeleteVideo(vid.id)}
                          aria-label="Delete video"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid rgba(201,162,39,0.16)' }}>
                <label className="adm-label" htmlFor="adm-bulk-links">
                  Bulk Add YouTube Links (one per line)
                </label>
                <textarea
                  id="adm-bulk-links"
                  rows={4}
                  className="adm-textarea"
                  placeholder="Paste multiple YouTube watch, shorts, or youtu.be links — one per line..."
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                />
                <div style={{ marginTop: 10 }}>
                  <button type="button" className="adm-btn" onClick={handleBulkAdd}>
                    Add Links to {selectedCat.name}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <p className="adm-hint">Select or create a category to manage its videos.</p>
          )}
        </div>
      </div>

      <div className="adm-tab-footer">
        <button
          type="button"
          className="adm-btn adm-btn--gold"
          disabled={saving}
          onClick={handleSave}
        >
          {saving ? 'Saving...' : 'Save changes'}
        </button>
      </div>
    </div>
  );
}
