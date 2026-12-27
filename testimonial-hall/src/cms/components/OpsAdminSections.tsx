import { useEffect, useState } from 'react';
import { isSupabaseConfigured } from '../../lib/supabase';
import {
  checkWistiaIntegrationHealth,
  deleteCollectionItem,
  exportCmsJson,
  importCmsJson,
  newCmsUuid,
  syncAllVideosFromWistia,
  syncLocalPortfolioVideosToSupabase,
  updateCmsAdminPassword,
  upsertCollectionItem,
} from '../cmsStore';
import { exportRowsToCsv } from '../imageUtils';
import type { CmsSnapshot } from '../types';

interface Props {
  section: 'dashboard' | 'messages' | 'backup' | 'users' | 'integrations';
  snapshot: CmsSnapshot;
  actorEmail: string;
  onNavigate: (sec: string) => void;
  showToast: (type: 'success' | 'error', msg: string) => void;
}

export default function OpsAdminSections({ section, snapshot, actorEmail, onNavigate, showToast }: Props) {
  const [unreadOnly, setUnreadOnly] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'owner' | 'editor'>('editor');
  const [newPassword, setNewPassword] = useState('');
  const [syncing, setSyncing] = useState(false);
  const [folderSyncState, setFolderSyncState] = useState<string>('');

  const [health, setHealth] = useState<{
    connected: boolean;
    mode: string;
    projectCount: number;
    latencyMs: number;
    message: string;
  } | null>(null);
  const [checkingHealth, setCheckingHealth] = useState(false);

  const runHealthCheck = async () => {
    setCheckingHealth(true);
    try {
      const res = await checkWistiaIntegrationHealth();
      setHealth(res);
    } finally {
      setCheckingHealth(false);
    }
  };

  useEffect(() => {
    if (section === 'integrations') {
      void runHealthCheck();
    }
  }, [section]);

  if (section === 'dashboard') {
    const unreadCount = snapshot.messages.filter((m) => !m.read).length;
    const totalImageBytes = snapshot.image_assets.reduce((acc, i) => acc + (i.size_bytes || 0), 0);

    const checklist = [
      { label: 'Brand Name & Contact Configured', ok: Boolean(snapshot.site_settings.site_name && snapshot.site_settings.email), go: 'settings' },
      { label: 'At Least 1 Wistia Video Ready', ok: snapshot.videos.some((v) => v.status === 'ready'), go: 'media' },
      { label: 'Hero Showcase Video Attached', ok: Boolean(snapshot.site_settings.hero_video_id), go: 'settings' },
      { label: '3+ Published Works Listed', ok: snapshot.works.filter((w) => w.published).length >= 3, go: 'works' },
      { label: '3+ Published Testimonials Active', ok: snapshot.testimonials.filter((t) => t.published).length >= 3, go: 'testimonials' },
      { label: 'Social Links Published', ok: snapshot.social_links.some((s) => s.published), go: 'settings' },
    ];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="cms-grid-4">
          <div className="cms-card">
            <div className="cms-kpi-label">Wistia Videos</div>
            <div className="cms-kpi-val">{snapshot.videos.length}</div>
          </div>
          <div className="cms-card">
            <div className="cms-kpi-label">Published Works</div>
            <div className="cms-kpi-val">{snapshot.works.filter((w) => w.published).length}</div>
          </div>
          <div className="cms-card">
            <div className="cms-kpi-label">Testimonials</div>
            <div className="cms-kpi-val">{snapshot.testimonials.filter((t) => t.published).length}</div>
          </div>
          <div className="cms-card">
            <div className="cms-kpi-label">Unread Messages</div>
            <div className="cms-kpi-val" style={{ color: unreadCount > 0 ? 'var(--cms-gold)' : undefined }}>
              {unreadCount}
            </div>
          </div>
        </div>

        <div className="cms-grid-2">
          <div className="cms-card">
            <div className="cms-card-head">
              <h3 className="cms-card-title">Quick Actions</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              <button type="button" className="cms-btn cms-btn-primary" onClick={() => onNavigate('media')}>+ Upload Video</button>
              <button type="button" className="cms-btn" onClick={() => onNavigate('works')}>+ Add Work</button>
              <button type="button" className="cms-btn" onClick={() => onNavigate('skills')}>+ Add Skill</button>
              <button type="button" className="cms-btn" onClick={() => onNavigate('testimonials')}>+ Add Testimonial</button>
              <button type="button" className="cms-btn" onClick={() => onNavigate('page-builder')}>Edit Pages</button>
            </div>
            <div className="cms-label" style={{ marginBottom: '6px' }}>Storage &amp; Media Usage</div>
            <div className="cms-row">
              <span>{snapshot.videos.length} Wistia videos · {snapshot.image_assets.length} WebP images ({Math.round(totalImageBytes / 1024)} KB)</span>
              <span className="cms-pill is-ready">Healthy</span>
            </div>
          </div>

          <div className="cms-card">
            <div className="cms-card-head">
              <h3 className="cms-card-title">Profile Completeness Checklist</h3>
              <span className="cms-pill">
                {checklist.filter((c) => c.ok).length}/{checklist.length}
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {checklist.map((item) => (
                <div key={item.label} className="cms-row" style={{ padding: '8px 12px' }}>
                  <span>{item.ok ? '✅' : '○'} {item.label}</span>
                  <button type="button" className="cms-btn cms-btn-sm" onClick={() => onNavigate(item.go)}>
                    {item.ok ? 'Review' : 'Complete'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Recent Video Uploads</h3>
            <button type="button" className="cms-btn cms-btn-sm" onClick={() => onNavigate('media')}>View All</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {snapshot.videos.slice(0, 4).map((v) => (
              <div key={v.id} className="cms-row">
                <div>
                  <strong>{v.title}</strong>
                  <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{v.wistia_hashed_id} · {Math.round(v.duration || 0)}s</div>
                </div>
                <span className={`cms-pill is-${v.status}`}>{v.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'messages') {
    const list = snapshot.messages.filter((m) => (unreadOnly ? !m.read : true));
    return (
      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Contact Inbox ({snapshot.messages.length})</h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className={`cms-btn cms-btn-sm ${unreadOnly ? 'cms-btn-primary' : ''}`} onClick={() => setUnreadOnly(!unreadOnly)}>
              {unreadOnly ? 'Showing Unread' : 'Filter Unread'}
            </button>
            <button
              type="button"
              className="cms-btn cms-btn-sm"
              onClick={() => {
                exportRowsToCsv(snapshot.messages as unknown as Record<string, unknown>[], 'naveen-cms-messages.csv');
                showToast('success', 'Exported messages CSV.');
              }}
            >
              Export CSV
            </button>
          </div>
        </div>
        {list.length === 0 ? (
          <p style={{ color: 'var(--cms-muted)' }}>No messages match the current filter.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {list.map((m) => (
              <div key={m.id} className="cms-row" style={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: '240px' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '4px' }}>
                    <strong>{m.name}</strong>
                    {!m.read && <span className="cms-pill is-processing">Unread</span>}
                    <span style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{m.email} {m.phone ? `· ${m.phone}` : ''}</span>
                  </div>
                  {m.subject && <div style={{ fontWeight: 600, fontSize: '13px', marginBottom: '4px' }}>{m.subject}</div>}
                  <p style={{ margin: 0, color: 'var(--cms-muted)', lineHeight: 1.5 }}>{m.body}</p>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <a className="cms-btn cms-btn-sm cms-btn-primary" href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.subject || 'Video Editing Quote'}`)}`}>
                    Reply Email
                  </a>
                  <button
                    type="button"
                    className="cms-btn cms-btn-sm"
                    onClick={() => upsertCollectionItem('messages', { ...m, read: !m.read }, actorEmail)}
                  >
                    {m.read ? 'Mark Unread' : 'Mark Read'}
                  </button>
                  <button
                    type="button"
                    className="cms-btn cms-btn-sm cms-btn-danger"
                    onClick={() => deleteCollectionItem('messages', m.id, actorEmail)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (section === 'backup') {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Backup, Restore &amp; Wistia Sync</h3>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="cms-btn cms-btn-primary"
              onClick={async () => {
                const json = await exportCmsJson();
                const blob = new Blob([json], { type: 'application/json' });
                const a = document.createElement('a');
                a.href = URL.createObjectURL(blob);
                a.download = `naveen-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
                a.click();
                URL.revokeObjectURL(a.href);
                showToast('success', 'Full CMS JSON backup downloaded.');
              }}
            >
              Export All JSON
            </button>

            <label className="cms-btn">
              Import JSON Backup
              <input
                type="file"
                accept="application/json,.json"
                style={{ display: 'none' }}
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  try {
                    const text = await f.text();
                    await importCmsJson(text, actorEmail);
                    showToast('success', 'Restored full CMS data from JSON backup.');
                  } catch (err: any) {
                    showToast('error', err?.message || 'Import failed.');
                  } finally {
                    e.target.value = '';
                  }
                }}
              />
            </label>

            <button
              type="button"
              className="cms-btn"
              disabled={syncing}
              onClick={async () => {
                setSyncing(true);
                try {
                  const res = await syncAllVideosFromWistia(actorEmail);
                  showToast('success', `Re-synced ${res.syncedCount} videos from Wistia.`);
                } catch (err: any) {
                  showToast('error', err?.message || 'Sync failed.');
                } finally {
                  setSyncing(false);
                }
              }}
            >
              {syncing ? 'Syncing…' : 'Re-sync All Videos from Wistia'}
            </button>

            {isSupabaseConfigured && (
              <button
                type="button"
                className="cms-btn cms-btn-primary"
                disabled={Boolean(folderSyncState)}
                onClick={async () => {
                  try {
                    setFolderSyncState('Preparing 50 videos…');
                    const res = await syncLocalPortfolioVideosToSupabase((info) => {
                      setFolderSyncState(`Uploading ${info.done}/${info.total}: ${info.currentTitle}`);
                    });
                    showToast(
                      'success',
                      `Uploaded ${res.uploadedCount} videos to Supabase Storage (${res.skippedCount} already synced).`
                    );
                  } catch (err: any) {
                    showToast('error', err?.message || 'Folder sync failed.');
                  } finally {
                    setFolderSyncState('');
                  }
                }}
              >
                {folderSyncState || 'Upload All Portfolio Videos → Supabase Storage'}
              </button>
            )}
          </div>
        </div>

        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Audit Log ({snapshot.audit_logs.length})</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '380px', overflowY: 'auto' }}>
            {snapshot.audit_logs.map((log) => (
              <div key={log.id} className="cms-row" style={{ padding: '8px 12px' }}>
                <div>
                  <strong>{log.summary}</strong>
                  <div style={{ fontSize: '11px', color: 'var(--cms-muted)' }}>
                    {log.actor_email} · {log.action} · {log.entity_type}
                  </div>
                </div>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: 'var(--cms-muted)' }}>
                  {new Date(log.created_at).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (section === 'users') {
    return (
      <div className="cms-grid-2">
        <div className="cms-card">
          <div className="cms-card-head">
            <h3 className="cms-card-title">Admin Users ({snapshot.admins.length})</h3>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
            <input className="cms-input" placeholder="Invite admin email..." value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} style={{ flex: 1 }} />
            <select className="cms-select" style={{ maxWidth: '110px' }} value={inviteRole} onChange={(e) => setInviteRole(e.target.value as 'owner' | 'editor')}>
              <option value="editor">Editor</option>
              <option value="owner">Owner</option>
            </select>
            <button
              type="button"
              className="cms-btn cms-btn-primary"
              onClick={async () => {
                if (!inviteEmail.includes('@')) return showToast('error', 'Enter a valid email.');
                await upsertCollectionItem(
                  'admins',
                  {
                    id: newCmsUuid(),
                    email: inviteEmail.trim().toLowerCase(),
                    role: inviteRole,
                    invited_by: actorEmail,
                    created_at: new Date().toISOString(),
                  },
                  actorEmail
                );
                setInviteEmail('');
                showToast('success', 'Admin user added to admins table.');
              }}
            >
              Invite
            </button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {snapshot.admins.map((adm) => (
              <div key={adm.id} className="cms-row">
                <div>
                  <strong>{adm.email}</strong>
                  <div style={{ fontSize: '11px', color: 'var(--cms-muted)' }}>Role: {adm.role}</div>
                </div>
                {snapshot.admins.length > 1 && adm.email !== actorEmail && (
                  <button type="button" className="cms-btn cms-btn-sm cms-btn-danger" onClick={() => deleteCollectionItem('admins', adm.id, actorEmail)}>
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="cms-card">
          <h3 className="cms-card-title" style={{ marginBottom: '12px' }}>Account Security</h3>
          <div className="cms-field">
            <label className="cms-label">New Password (min 6 chars)</label>
            <input type="password" className="cms-input" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
          </div>
          <button
            type="button"
            className="cms-btn cms-btn-primary"
            onClick={async () => {
              try {
                await updateCmsAdminPassword(newPassword);
                setNewPassword('');
                showToast('success', 'Password updated.');
              } catch (err: any) {
                showToast('error', err?.message || 'Password update failed.');
              }
            }}
          >
            Change Password
          </button>
        </div>
      </div>
    );
  }

  // Settings > Integrations
  return (
    <div className="cms-grid-2">
      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Wistia Integration Health</h3>
          <button type="button" className="cms-btn cms-btn-sm cms-btn-primary" disabled={checkingHealth} onClick={runHealthCheck}>
            {checkingHealth ? 'Checking…' : 'Run Health Check'}
          </button>
        </div>
        <div className="cms-row" style={{ marginBottom: '12px' }}>
          <div>
            <strong>Status: {health?.connected ? 'Connected' : 'Check Needed'}</strong>
            <div style={{ fontSize: '12px', color: 'var(--cms-muted)' }}>{health?.message || 'Verifying wistia-projects Edge Function…'}</div>
          </div>
          <span className={`cms-pill ${health?.connected ? 'is-ready' : 'is-failed'}`}>
            {health ? `${health.latencyMs}ms · ${health.projectCount} projects` : 'Checking'}
          </span>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--cms-muted)', lineHeight: 1.55 }}>
          Security guarantee: <code>WISTIA_API_TOKEN</code> is stored strictly in Supabase Edge Function secrets and is never exposed to the browser bundle or database tables.
        </p>
      </div>

      <div className="cms-card">
        <div className="cms-card-head">
          <h3 className="cms-card-title">Supabase Cloud &amp; All-Media Storage</h3>
          <span className={`cms-pill ${isSupabaseConfigured ? 'is-ready' : 'is-processing'}`}>
            {isSupabaseConfigured ? 'Supabase Connected' : 'Demo Bridge'}
          </span>
        </div>
        <p style={{ fontSize: '12px', color: 'var(--cms-muted)', marginBottom: '10px', lineHeight: 1.55 }}>
          {health?.mode === 'supabase-storage'
            ? 'Direct Supabase Storage is active for videos, thumbnails, and WebP images (no external secrets exposed to browser).'
            : 'Supabase Postgres + Auth + Storage buckets (videos, thumbnails, images) power admin writes and public reads.'}
        </p>
        <pre className="cms-code">{`# SQL Setup (run once in Supabase Dashboard -> SQL Editor):\nsupabase/SETUP_ALL.sql\n\n# Optional Wistia Edge Function secret rotation:\nsupabase secrets set WISTIA_API_TOKEN=YOUR_NEW_TOKEN\nsupabase functions deploy wistia-projects wistia-upload wistia-list-media wistia-media-update wistia-sync`}</pre>
      </div>
    </div>
  );
}
