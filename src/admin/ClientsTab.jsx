import React, { useEffect, useState } from 'react';
import {
  loadCollectionData,
  makeId,
  moveArrayItem,
  saveCollectionData,
  uploadAdminFile,
} from './adminService';
import { SEED_CLIENTS, SEED_INDUSTRIES } from '../data/seed';
import { isValidVideoLink } from '../lib/youtube';

export default function ClientsTab({ onDirtyChange, onStatus, registerSave }) {
  const [clients, setClients] = useState([]);
  const [industries, setIndustries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const [cliData, indData] = await Promise.all([
          loadCollectionData('clients', SEED_CLIENTS),
          loadCollectionData('industries', SEED_INDUSTRIES),
        ]);
        if (!active) return;
        setClients(cliData);
        setIndustries(indData);
        onDirtyChange(false);
      } catch (err) {
        onStatus('error', err.message || 'Failed to load clients.');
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

  const addClient = () => {
    setClients((prev) => [
      ...prev,
      {
        id: makeId('cli'),
        name: 'New Client',
        logoUrl: '',
        industry: industries[0]?.name || 'Medical',
        country: 'India',
        flag: '🇮🇳',
        deliverable: '',
        sampleVideoUrls: [],
        order: prev.length,
      },
    ]);
    markDirty();
  };

  const updateClient = (id, patch) => {
    setClients((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
    markDirty();
  };

  const handleLogoUpload = async (clientId, file) => {
    if (!file) return;
    try {
      const url = await uploadAdminFile(file, 'logos');
      updateClient(clientId, { logoUrl: url });
      onStatus('info', 'Logo uploaded. Remember to Save changes.');
    } catch (err) {
      onStatus('error', err.message || 'Logo upload failed.');
    }
  };

  const addIndustry = () => {
    setIndustries((prev) => [
      ...prev,
      { id: makeId('ind'), name: 'New Industry', order: prev.length },
    ]);
    markDirty();
  };

  const handleSave = async () => {
    for (const cli of clients) {
      if (!cli.name || !cli.name.trim()) {
        onStatus('error', 'Every client must have a name.');
        return false;
      }
      for (const link of cli.sampleVideoUrls || []) {
        if (link && link.trim() && !isValidVideoLink(link)) {
          onStatus('error', `Invalid sample video URL on client "${cli.name}".`);
          return false;
        }
      }
    }
    for (const ind of industries) {
      if (!ind.name || !ind.name.trim()) {
        onStatus('error', 'Every industry must have a name.');
        return false;
      }
    }

    setSaving(true);
    try {
      const [savedClients, savedIndustries] = await Promise.all([
        saveCollectionData('clients', clients),
        saveCollectionData('industries', industries),
      ]);
      setClients(savedClients);
      setIndustries(savedIndustries);
      onDirtyChange(false);
      onStatus('success', 'Saved, live on your website.');
      return true;
    } catch (err) {
      onStatus('error', err.message || 'Failed to save clients.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    registerSave(handleSave);
  });

  if (loading) return <p className="adm-hint">Loading clients...</p>;

  return (
    <div className="adm-stack">
      <div className="adm-panel-card">
        <div className="adm-row" style={{ justifyContent: 'space-between', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Industries (Filter Chips)</h2>
          <button type="button" className="adm-btn adm-btn--gold adm-btn--sm" onClick={addIndustry}>
            + Add Industry
          </button>
        </div>

        <div className="adm-stack">
          {industries.map((ind, idx) => (
            <div key={ind.id} className="adm-row">
              <input
                type="text"
                className="adm-input"
                style={{ flex: '1 1 200px' }}
                value={ind.name}
                onChange={(e) => {
                  const val = e.target.value;
                  setIndustries((prev) =>
                    prev.map((item) => (item.id === ind.id ? { ...item, name: val } : item))
                  );
                  markDirty();
                }}
              />
              <button
                type="button"
                className="adm-btn adm-btn--sm"
                disabled={idx === 0}
                onClick={() => {
                  setIndustries((prev) => moveArrayItem(prev, idx, -1));
                  markDirty();
                }}
              >
                ↑
              </button>
              <button
                type="button"
                className="adm-btn adm-btn--sm"
                disabled={idx === industries.length - 1}
                onClick={() => {
                  setIndustries((prev) => moveArrayItem(prev, idx, 1));
                  markDirty();
                }}
              >
                ↓
              </button>
              <button
                type="button"
                className="adm-btn adm-btn--sm adm-btn--danger"
                onClick={() => {
                  setIndustries((prev) => prev.filter((item) => item.id !== ind.id));
                  markDirty();
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="adm-panel-card">
        <div className="adm-row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Clients ({clients.length})</h2>
          <button type="button" className="adm-btn adm-btn--gold" onClick={addClient}>
            + Add Client
          </button>
        </div>

        <div className="adm-stack">
          {clients.map((cli, idx) => (
            <div key={cli.id} className="adm-panel-card" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="adm-row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
                <strong>{cli.name || `Client #${idx + 1}`}</strong>
                <div className="adm-row">
                  <button
                    type="button"
                    className="adm-btn adm-btn--sm"
                    disabled={idx === 0}
                    onClick={() => {
                      setClients((prev) => moveArrayItem(prev, idx, -1));
                      markDirty();
                    }}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn--sm"
                    disabled={idx === clients.length - 1}
                    onClick={() => {
                      setClients((prev) => moveArrayItem(prev, idx, 1));
                      markDirty();
                    }}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn--sm adm-btn--danger"
                    onClick={() => {
                      setClients((prev) => prev.filter((item) => item.id !== cli.id));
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
                    value={cli.name}
                    onChange={(e) => updateClient(cli.id, { name: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Industry</label>
                  <select
                    className="adm-select"
                    value={cli.industry}
                    onChange={(e) => updateClient(cli.id, { industry: e.target.value })}
                  >
                    {industries.map((ind) => (
                      <option key={ind.id} value={ind.name}>
                        {ind.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="adm-field">
                  <label className="adm-label">Country</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={cli.country || ''}
                    onChange={(e) => updateClient(cli.id, { country: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Flag Emoji</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={cli.flag || ''}
                    onChange={(e) => updateClient(cli.id, { flag: e.target.value })}
                  />
                </div>
              </div>

              <div className="adm-field">
                <label className="adm-label">Deliverable</label>
                <input
                  type="text"
                  className="adm-input"
                  value={cli.deliverable || ''}
                  onChange={(e) => updateClient(cli.id, { deliverable: e.target.value })}
                />
              </div>

              <div className="adm-grid-2">
                <div className="adm-field">
                  <label className="adm-label">Logo URL (or upload)</label>
                  <input
                    type="text"
                    className="adm-input"
                    placeholder="https://..."
                    value={cli.logoUrl || ''}
                    onChange={(e) => updateClient(cli.id, { logoUrl: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Upload Logo Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    className="adm-input"
                    onChange={(e) => handleLogoUpload(cli.id, e.target.files?.[0])}
                  />
                </div>
              </div>

              <div className="adm-field" style={{ marginBottom: 0 }}>
                <label className="adm-label">Sample Video Links (one per line)</label>
                <textarea
                  rows={2}
                  className="adm-textarea"
                  placeholder="https://youtube.com/shorts/..."
                  value={(cli.sampleVideoUrls || []).join('\n')}
                  onChange={(e) =>
                    updateClient(cli.id, {
                      sampleVideoUrls: e.target.value
                        .split(/\r?\n/)
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
            </div>
          ))}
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
