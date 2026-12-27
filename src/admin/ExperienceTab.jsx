import React, { useEffect, useState } from 'react';
import {
  loadCollectionData,
  makeId,
  moveArrayItem,
  saveCollectionData,
} from './adminService';
import { SEED_EXPERIENCE, SEED_SKILLS } from '../data/seed';

export default function ExperienceTab({ onDirtyChange, onStatus, registerSave }) {
  const [experience, setExperience] = useState([]);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const [expData, skillData] = await Promise.all([
          loadCollectionData('experience', SEED_EXPERIENCE),
          loadCollectionData('skills', SEED_SKILLS),
        ]);
        if (!active) return;
        setExperience(expData);
        setSkills(skillData);
        onDirtyChange(false);
      } catch (err) {
        onStatus('error', err.message || 'Failed to load experience.');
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

  const addExperience = () => {
    setExperience((prev) => [
      {
        id: makeId('exp'),
        role: 'New Role',
        company: '',
        dates: '2025–Present',
        bullets: ['Key achievement'],
        tools: ['DaVinci Resolve'],
        order: 0,
      },
      ...prev,
    ]);
    markDirty();
  };

  const updateExperience = (id, patch) => {
    setExperience((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
    markDirty();
  };

  const addSkill = () => {
    setSkills((prev) => [
      ...prev,
      { id: makeId('sk'), name: 'New Skill', value: 90, order: prev.length },
    ]);
    markDirty();
  };

  const updateSkill = (id, patch) => {
    setSkills((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
    markDirty();
  };

  const handleSave = async () => {
    for (const exp of experience) {
      if (!exp.role || !exp.role.trim()) {
        onStatus('error', 'Every experience item needs a role.');
        return false;
      }
    }
    for (const sk of skills) {
      if (!sk.name || !sk.name.trim()) {
        onStatus('error', 'Every skill needs a name.');
        return false;
      }
    }

    setSaving(true);
    try {
      const [savedExp, savedSkills] = await Promise.all([
        saveCollectionData('experience', experience),
        saveCollectionData('skills', skills),
      ]);
      setExperience(savedExp);
      setSkills(savedSkills);
      onDirtyChange(false);
      onStatus('success', 'Saved, live on your website.');
      return true;
    } catch (err) {
      onStatus('error', err.message || 'Failed to save experience.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    registerSave(handleSave);
  });

  if (loading) return <p className="adm-hint">Loading experience...</p>;

  return (
    <div className="adm-stack">
      <div className="adm-panel-card">
        <div className="adm-row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Timeline Items</h2>
          <button type="button" className="adm-btn adm-btn--gold" onClick={addExperience}>
            + Add Experience
          </button>
        </div>

        <div className="adm-stack">
          {experience.map((exp, idx) => (
            <div key={exp.id} className="adm-panel-card" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="adm-row" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
                <strong>#{idx + 1}</strong>
                <div className="adm-row">
                  <button
                    type="button"
                    className="adm-btn adm-btn--sm"
                    disabled={idx === 0}
                    onClick={() => {
                      setExperience((prev) => moveArrayItem(prev, idx, -1));
                      markDirty();
                    }}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn--sm"
                    disabled={idx === experience.length - 1}
                    onClick={() => {
                      setExperience((prev) => moveArrayItem(prev, idx, 1));
                      markDirty();
                    }}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    className="adm-btn adm-btn--sm adm-btn--danger"
                    onClick={() => {
                      setExperience((prev) => prev.filter((item) => item.id !== exp.id));
                      markDirty();
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="adm-grid-2">
                <div className="adm-field">
                  <label className="adm-label">Role</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={exp.role}
                    onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Company (optional)</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={exp.company || ''}
                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Dates</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={exp.dates || ''}
                    onChange={(e) => updateExperience(exp.id, { dates: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">Tools (comma-separated)</label>
                  <input
                    type="text"
                    className="adm-input"
                    value={(exp.tools || []).join(', ')}
                    onChange={(e) =>
                      updateExperience(exp.id, {
                        tools: e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>
              </div>

              <div className="adm-field" style={{ marginBottom: 0 }}>
                <label className="adm-label">Achievement Bullets (one per line)</label>
                <textarea
                  rows={3}
                  className="adm-textarea"
                  value={(exp.bullets || []).join('\n')}
                  onChange={(e) =>
                    updateExperience(exp.id, {
                      bullets: e.target.value
                        .split(/\r?\n/)
                        .map((b) => b.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="adm-panel-card">
        <div className="adm-row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18 }}>Skill Bars</h2>
          <button type="button" className="adm-btn adm-btn--gold" onClick={addSkill}>
            + Add Skill
          </button>
        </div>

        <div className="adm-stack">
          {skills.map((sk, idx) => (
            <div key={sk.id} className="adm-row" style={{ justifyContent: 'space-between' }}>
              <input
                type="text"
                className="adm-input"
                style={{ flex: '1 1 200px' }}
                value={sk.name}
                onChange={(e) => updateSkill(sk.id, { name: e.target.value })}
              />
              <div className="adm-row" style={{ flex: '1 1 220px' }}>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sk.value}
                  style={{ flex: 1 }}
                  onChange={(e) => updateSkill(sk.id, { value: Number(e.target.value) })}
                />
                <span style={{ minWidth: 42, textAlign: 'right', color: '#e8c547', fontWeight: 700 }}>
                  {sk.value}%
                </span>
              </div>
              <div className="adm-row">
                <button
                  type="button"
                  className="adm-btn adm-btn--sm"
                  disabled={idx === 0}
                  onClick={() => {
                    setSkills((prev) => moveArrayItem(prev, idx, -1));
                    markDirty();
                  }}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn--sm"
                  disabled={idx === skills.length - 1}
                  onClick={() => {
                    setSkills((prev) => moveArrayItem(prev, idx, 1));
                    markDirty();
                  }}
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn--sm adm-btn--danger"
                  onClick={() => {
                    setSkills((prev) => prev.filter((item) => item.id !== sk.id));
                    markDirty();
                  }}
                >
                  ✕
                </button>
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
