import React, { useEffect, useState } from 'react';
import { loadDocumentData, saveDocumentData } from './adminService';
import { SEED_SETTINGS } from '../data/seed';

const FIELD_GROUPS = [
  {
    title: 'Hero Section',
    fields: [
      { key: 'heroEyebrow', label: 'Hero Eyebrow' },
      { key: 'heroTitleHtml', label: 'Hero Title (wrap gold words in <em>...</em>)' },
      { key: 'heroSub', label: 'Hero Subtitle', multiline: true },
      { key: 'heroBtn1', label: 'Primary Button Label' },
      { key: 'heroBtn2', label: 'Secondary Button Label' },
    ],
  },
  {
    title: 'Showreel & Portfolio',
    fields: [
      { key: 'showreelEyebrow', label: 'Showreel Eyebrow' },
      { key: 'showreelTitle', label: 'Showreel Title' },
      { key: 'showreelSub', label: 'Showreel Subtitle' },
      { key: 'portfolioEyebrow', label: 'Portfolio Eyebrow' },
      { key: 'portfolioTitle', label: 'Portfolio Title' },
      { key: 'canvaUrl', label: '"Watch Full Portfolio" External Link' },
    ],
  },
  {
    title: 'Clients & Closing CTA',
    fields: [
      { key: 'clientsSub', label: 'Clients Subtitle' },
      { key: 'ctaEyebrow', label: 'CTA Eyebrow' },
      { key: 'ctaTitle', label: 'CTA Title' },
      { key: 'ctaSub', label: 'CTA Subtitle', multiline: true },
      { key: 'whatsapp', label: 'WhatsApp Number (digits with country code, e.g. 919363931694)' },
      { key: 'phone', label: 'Phone Number (for tel: link, e.g. +919363931694)' },
      { key: 'whatsappText', label: 'Pre-filled WhatsApp Message', multiline: true },
    ],
  },
  {
    title: 'Connect Links',
    fields: [
      { key: 'email', label: 'Email Address (mailto:)' },
      { key: 'instagram1Label', label: 'Instagram 1 Handle / Label' },
      { key: 'instagram1Url', label: 'Instagram 1 URL' },
      { key: 'instagram2Label', label: 'Instagram 2 Handle / Label' },
      { key: 'instagram2Url', label: 'Instagram 2 URL' },
      { key: 'linkedinUrl', label: 'LinkedIn Profile URL' },
      { key: 'googleProfileUrl', label: 'Google Profile URL' },
    ],
  },
];

export default function SettingsTab({ onDirtyChange, onStatus, registerSave }) {
  const [form, setForm] = useState(SEED_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const data = await loadDocumentData('settings/main', SEED_SETTINGS);
        if (!active) return;
        setForm(data);
        onDirtyChange(false);
      } catch (err) {
        onStatus('error', err.message || 'Failed to load settings.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    onDirtyChange(true);
  };

  const handleSave = async () => {
    if (!form.whatsapp || !form.whatsapp.trim()) {
      onStatus('error', 'WhatsApp number is required.');
      return false;
    }
    setSaving(true);
    try {
      const saved = await saveDocumentData('settings/main', form);
      setForm(saved);
      onDirtyChange(false);
      onStatus('success', 'Saved, live on your website.');
      return true;
    } catch (err) {
      onStatus('error', err.message || 'Failed to save settings.');
      return false;
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    registerSave(handleSave);
  });

  if (loading) return <p className="adm-hint">Loading settings...</p>;

  return (
    <div className="adm-stack">
      {FIELD_GROUPS.map((group) => (
        <div key={group.title} className="adm-panel-card">
          <h2 style={{ margin: '0 0 16px', fontSize: 18 }}>{group.title}</h2>
          {group.fields.map((f) => (
            <div key={f.key} className="adm-field">
              <label className="adm-label" htmlFor={`set-${f.key}`}>
                {f.label}
              </label>
              {f.multiline ? (
                <textarea
                  id={`set-${f.key}`}
                  rows={2}
                  className="adm-textarea"
                  value={form[f.key] || ''}
                  onChange={(e) => updateField(f.key, e.target.value)}
                />
              ) : (
                <input
                  id={`set-${f.key}`}
                  type="text"
                  className="adm-input"
                  value={form[f.key] || ''}
                  onChange={(e) => updateField(f.key, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>
      ))}

      <div className="adm-tab-footer">
        <button type="button" className="adm-btn adm-btn--gold" disabled={saving} onClick={handleSave}>
          {saving ? 'Saving...' : 'Save changes'}
        </button>
      </div>
    </div>
  );
}
