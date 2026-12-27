import React, { useEffect, useState } from 'react';
import {
  loadCollectionData,
  makeId,
  moveArrayItem,
  saveCollectionData,
} from './adminService';
import { SEED_NUMBERS } from '../data/seed';

export default function NumbersTab({ onDirtyChange, onStatus, registerSave }) {
  const [numbers, setNumbers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const data = await loadCollectionData('numbers', SEED_NUMBERS);
        if (!active) return;
        setNumbers(data);
        onDirtyChange(false);
      } catch (err) {
        onStatus('error', err.message || 'Failed to load numbers.');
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

  const addNumber = () => {
    setNumbers((prev) => [
      ...prev,
      { id: makeId('num'), value: 100, suffix: '+', label: 'New Stat', order: prev.length },
    ]);
    markDirty();
  };

  const updateNumber = (id, patch) => {
    setNumbers((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)));
    markDirty();
  };

  const handleSave = async () => {
    for (const num of numbers) {
      if (!num.label || !num.label.trim()) {
        onStatus('error', 'Every stat needs a label.');
        return false;
      }
    }
    setSaving(true);
    try {
      const saved = await saveCollectionData('numbers', numbers);
      setNumbers(saved);
      onDirtyChange(false);
      onStatus('success', 'Saved, live on your website.');
      return true;
    } catch (err) {
      onStatus('error', err.message || 'Failed to save numbers.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    registerSave(handleSave);
  });

  if (loading) return <p className="adm-hint">Loading numbers...</p>;

  return (
    <div className="adm-stack">
      <div className="adm-panel-card">
        <div className="adm-row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Numbers Strip ({numbers.length})</h2>
          <button type="button" className="adm-btn adm-btn--gold" onClick={addNumber}>
            + Add Stat
          </button>
        </div>

        <div className="adm-stack">
          {numbers.map((item, idx) => (
            <div key={item.id} className="adm-row">
              <input
                type="number"
                className="adm-input"
                style={{ width: 110 }}
                aria-label="Value"
                value={item.value}
                onChange={(e) => updateNumber(item.id, { value: Number(e.target.value) })}
              />
              <input
                type="text"
                className="adm-input"
                style={{ width: 80 }}
                aria-label="Suffix"
                placeholder="+, %, M+"
                value={item.suffix || ''}
                onChange={(e) => updateNumber(item.id, { suffix: e.target.value })}
              />
              <input
                type="text"
                className="adm-input"
                style={{ flex: '1 1 200px' }}
                aria-label="Label"
                value={item.label}
                onChange={(e) => updateNumber(item.id, { label: e.target.value })}
              />
              <button
                type="button"
                className="adm-btn adm-btn--sm"
                disabled={idx === 0}
                onClick={() => {
                  setNumbers((prev) => moveArrayItem(prev, idx, -1));
                  markDirty();
                }}
              >
                ↑
              </button>
              <button
                type="button"
                className="adm-btn adm-btn--sm"
                disabled={idx === numbers.length - 1}
                onClick={() => {
                  setNumbers((prev) => moveArrayItem(prev, idx, 1));
                  markDirty();
                }}
              >
                ↓
              </button>
              <button
                type="button"
                className="adm-btn adm-btn--sm adm-btn--danger"
                onClick={() => {
                  setNumbers((prev) => prev.filter((n) => n.id !== item.id));
                  markDirty();
                }}
              >
                ✕
              </button>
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
