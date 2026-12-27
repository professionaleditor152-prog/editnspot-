import React, { useEffect, useState } from 'react';
import {
  CLIENT_TABS,
  CLIENT_YEARS,
  loadDirectoryClients,
  saveDirectoryClients,
  SEED_DIRECTORY_CLIENTS,
  syncDirectoryClientsFromSupabase,
  type ClientCategory,
  type ClientEntry,
} from '../../../../src/data/clients';

export interface ClientsDirectorySectionProps {
  showToast: (type: 'success' | 'error', text: string) => void;
}

const EMPTY_FORM: Omit<ClientEntry, 'id'> = {
  name: '',
  category: 'medical',
  year: 2026,
  logoUrl: '',
  videos: undefined,
  note: '',
};

export default function ClientsDirectorySection({ showToast }: ClientsDirectorySectionProps) {
  const [clients, setClients] = useState<ClientEntry[]>(() => loadDirectoryClients());
  const [filterCat, setFilterCat] = useState<ClientCategory | 'all'>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<ClientEntry, 'id'>>(EMPTY_FORM);

  useEffect(() => {
    setClients(loadDirectoryClients());
    void syncDirectoryClientsFromSupabase().then((next) => setClients(next));
  }, []);

  const persist = (next: ClientEntry[], msg: string) => {
    setClients(next);
    saveDirectoryClients(next);
    showToast('success', msg);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    if (!trimmedName) {
      showToast('error', 'Client name is required.');
      return;
    }

    const cleanEntry: ClientEntry = {
      id: editingId || `dir-${Date.now()}`,
      name: trimmedName,
      category: form.category,
      year: Number(form.year) || 2025,
      logoUrl: form.logoUrl?.trim() || undefined,
      videos: form.videos ? Number(form.videos) : undefined,
      note: form.note?.trim() || undefined,
    };

    if (editingId) {
      persist(
        clients.map((c) => (c.id === editingId ? cleanEntry : c)),
        `Updated ${cleanEntry.name}.`
      );
      setEditingId(null);
      setForm(EMPTY_FORM);
    } else {
      persist([cleanEntry, ...clients], `Added ${cleanEntry.name}.`);
      setForm(EMPTY_FORM);
    }
  };

  const handleEdit = (item: ClientEntry) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      category: item.category,
      year: item.year,
      logoUrl: item.logoUrl || '',
      videos: item.videos,
      note: item.note || '',
    });
  };

  const handleDelete = (item: ClientEntry) => {
    persist(
      clients.filter((c) => c.id !== item.id),
      `Deleted ${item.name}.`
    );
    if (editingId === item.id) {
      setEditingId(null);
      setForm(EMPTY_FORM);
    }
  };

  const visibleClients =
    filterCat === 'all' ? clients : clients.filter((c) => c.category === filterCat);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <form className="cms-card" onSubmit={handleSubmit}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <h2 style={{ margin: 0, fontSize: '16px' }}>
            {editingId ? 'Edit Client' : 'Add Client'}
          </h2>
          <button
            type="button"
            className="cms-btn"
            onClick={() => persist(SEED_DIRECTORY_CLIENTS, 'Reset clients list to defaults.')}
          >
            Reset Defaults
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
          <div className="cms-field">
            <label className="cms-label" htmlFor="dir-cli-name">Client Name *</label>
            <input
              id="dir-cli-name"
              className="cms-input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Surya Hospital"
              required
            />
          </div>

          <div className="cms-field">
            <label className="cms-label" htmlFor="dir-cli-cat">Category</label>
            <select
              id="dir-cli-cat"
              className="cms-input"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as ClientCategory })}
            >
              {CLIENT_TABS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="cms-field">
            <label className="cms-label" htmlFor="dir-cli-year">Year</label>
            <select
              id="dir-cli-year"
              className="cms-input"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
            >
              {CLIENT_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          <div className="cms-field">
            <label className="cms-label" htmlFor="dir-cli-videos">Videos</label>
            <input
              id="dir-cli-videos"
              type="number"
              min={0}
              className="cms-input"
              value={form.videos ?? ''}
              onChange={(e) =>
                setForm({ ...form, videos: e.target.value ? Number(e.target.value) : undefined })
              }
              placeholder="16"
            />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          <div className="cms-field">
            <label className="cms-label" htmlFor="dir-cli-logo">Logo URL (optional)</label>
            <input
              id="dir-cli-logo"
              className="cms-input"
              value={form.logoUrl || ''}
              onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
              placeholder="/brands/clinic-1-suriya.png"
            />
          </div>

          <div className="cms-field">
            <label className="cms-label" htmlFor="dir-cli-note">Keywords / One-line Note</label>
            <input
              id="dir-cli-note"
              className="cms-input"
              value={form.note || ''}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder="Clinic Reels · 16/mo"
            />
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
          <button type="submit" className="cms-btn is-primary">
            {editingId ? 'Save Changes' : 'Add Client'}
          </button>
          {editingId && (
            <button
              type="button"
              className="cms-btn"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="cms-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <h2 style={{ margin: 0, fontSize: '16px' }}>
            Clients ({visibleClients.length})
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            <button
              type="button"
              className={`cms-btn ${filterCat === 'all' ? 'is-primary' : ''}`}
              onClick={() => setFilterCat('all')}
            >
              All
            </button>
            {CLIENT_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`cms-btn ${filterCat === t.id ? 'is-primary' : ''}`}
                onClick={() => setFilterCat(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="cms-table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Category</th>
                <th>Year</th>
                <th>Videos</th>
                <th>Keywords</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visibleClients.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{CLIENT_TABS.find((t) => t.id === item.category)?.label || item.category}</td>
                  <td>{item.year}</td>
                  <td>{item.videos ?? '—'}</td>
                  <td>{item.note || '—'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button type="button" className="cms-btn" onClick={() => handleEdit(item)}>
                        Edit
                      </button>
                      <button type="button" className="cms-btn" onClick={() => handleDelete(item)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
