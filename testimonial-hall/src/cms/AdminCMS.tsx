import React, { useCallback, useEffect, useState } from 'react';
import { ensureFontsLoaded } from '../lib/fonts';
import { isSupabaseConfigured } from '../lib/supabase';
import {
  getCmsAdminSession,
  getSupabaseSchemaStatus,
  signInCmsAdmin,
  signOutCmsAdmin,
  useCmsSnapshot,
} from './cmsStore';
import './AdminCMS.css';
import ContentCrudSections from './components/ContentCrudSections';
import EmbedBuilderSection from './components/EmbedBuilderSection';
import MediaLibrarySection from './components/MediaLibrarySection';
import OpsAdminSections from './components/OpsAdminSections';
import PlayerCustomizationSection from './components/PlayerCustomizationSection';
import SitePageThemeSections from './components/SitePageThemeSections';
import VisualSiteEditor from './components/VisualSiteEditor';
import ClientsDirectorySection from './components/ClientsDirectorySection';

type NavId =
  | 'visual-editor'
  | 'dashboard'
  | 'media'
  | 'player'
  | 'embed'
  | 'settings'
  | 'skills'
  | 'works'
  | 'clients'
  | 'packages'
  | 'testimonials'
  | 'about'
  | 'page-builder'
  | 'theme'
  | 'messages'
  | 'backup'
  | 'users'
  | 'integrations';

const NAV_GROUPS: Array<{
  heading: string;
  items: Array<{ id: NavId; label: string }>;
}> = [
  {
    heading: 'Overview',
    items: [
      { id: 'visual-editor', label: 'Visual Site Editor' },
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'media', label: 'Media Library (Wistia)' },
      { id: 'player', label: 'Player Customization' },
      { id: 'embed', label: 'Embed Builder' },
    ],
  },
  {
    heading: 'Content',
    items: [
      { id: 'works', label: 'Works & Categories' },
      { id: 'clients', label: 'Clients' },
      { id: 'skills', label: 'Skills & Categories' },
      { id: 'testimonials', label: 'Testimonials' },
      { id: 'packages', label: 'Packages' },
      { id: 'about', label: 'About & Stats' },
    ],
  },
  {
    heading: 'Design & Site',
    items: [
      { id: 'page-builder', label: 'Page Builder' },
      { id: 'theme', label: 'Theme Editor' },
      { id: 'settings', label: 'Site Settings' },
    ],
  },
  {
    heading: 'Operations',
    items: [
      { id: 'messages', label: 'Messages Inbox' },
      { id: 'backup', label: 'Backup & Sync' },
      { id: 'users', label: 'Admin Users' },
      { id: 'integrations', label: 'Integrations' },
    ],
  },
];

export interface AdminCMSProps {
  onExitAdmin?: () => void;
}

export default function AdminCMS({ onExitAdmin }: AdminCMSProps) {
  const { snapshot, loading } = useCmsSnapshot();
  const [session, setSession] = useState<{ email: string; role: string } | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [email, setEmail] = useState(
    isSupabaseConfigured ? 'professionaleditor152@gmail.com' : 'demo@naveenvideoeditor.com'
  );
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [schemaInfo, setSchemaInfo] = useState<{
    tablesReady: boolean;
    bucketsReady: boolean;
    message: string;
  } | null>(null);

  const [activeNav, setActiveNav] = useState<NavId>('visual-editor');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 3600);
  }, []);

  useEffect(() => {
    ensureFontsLoaded();
    getCmsAdminSession()
      .then((sess) => setSession(sess))
      .finally(() => setAuthReady(true));
    if (isSupabaseConfigured) {
      getSupabaseSchemaStatus()
        .then((st) => setSchemaInfo(st))
        .catch(() => {});
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const sess = await signInCmsAdmin(email, password || 'demo');
      setSession(sess);
    } catch (err: any) {
      setAuthError(err?.message || 'Login failed.');
    }
  };

  if (!authReady) {
    return (
      <div className="cms-shell" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <span className="cms-label">Loading CMS…</span>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="cms-shell" style={{ alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
        <form className="cms-card" style={{ maxWidth: '420px', width: '100%' }} onSubmit={handleLogin}>
          <div className="cms-brand-eyebrow">EDITNSPOT</div>
          <h1 className="cms-brand-title" style={{ marginBottom: '8px' }}>Full CMS Sign In</h1>
          <p style={{ fontSize: '12px', color: 'var(--cms-muted)', marginBottom: '12px' }}>
            {isSupabaseConfigured
              ? 'Connected to Supabase (cjxrgblljtxfydxjgseu). Sign in with your Supabase Admin account.'
              : 'Demo Mode active (Supabase env not set): sign in with any credentials to manage CMS & storage workflows.'}
          </p>
          {isSupabaseConfigured && schemaInfo && !schemaInfo.tablesReady && (
            <div
              style={{
                fontSize: '11.5px',
                lineHeight: 1.5,
                padding: '10px 12px',
                borderRadius: '10px',
                marginBottom: '12px',
                background: 'rgba(232,197,71,0.1)',
                border: '1px solid rgba(232,197,71,0.35)',
                color: '#f7e59d',
              }}
            >
              <strong>One-time SQL Setup needed:</strong> {schemaInfo.message} Open Supabase SQL Editor and run{' '}
              <code>supabase/SETUP_ALL.sql</code>, then create your Auth user for{' '}
              <code>professionaleditor152@gmail.com</code>.
            </div>
          )}
          <div className="cms-field">
            <label className="cms-label" htmlFor="cms-login-email">Email</label>
            <input id="cms-login-email" type="email" className="cms-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="cms-field">
            <label className="cms-label" htmlFor="cms-login-pw">Password</label>
            <input
              id="cms-login-pw"
              type="password"
              className="cms-input"
              placeholder={isSupabaseConfigured ? '••••••••' : 'Enter any demo password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required={isSupabaseConfigured}
            />
          </div>
          {authError && <div style={{ color: '#fca5a5', fontSize: '12px', marginBottom: '10px' }}>{authError}</div>}
          <button type="submit" className="cms-btn cms-btn-primary" style={{ width: '100%' }}>
            Open CMS Dashboard
          </button>
        </form>
      </div>
    );
  }

  const unreadMessages = snapshot.messages.filter((m) => !m.read).length;
  const activeTitle =
    NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === activeNav)?.label || 'Dashboard';

  return (
    <div className="cms-shell">
      <div className={`cms-sidebar-overlay ${drawerOpen ? 'is-open' : ''}`} onClick={() => setDrawerOpen(false)} />

      <aside className={`cms-sidebar ${drawerOpen ? 'is-open' : ''}`} aria-label="CMS Sidebar Navigation">
        <div className="cms-brand">
          <div className="cms-brand-eyebrow">Naveen Elite CMS</div>
          <h2 className="cms-brand-title">Studio Admin</h2>
        </div>

        {NAV_GROUPS.map((group) => (
          <div key={group.heading} className="cms-nav-group">
            <div className="cms-nav-heading">{group.heading}</div>
            {group.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`cms-nav-btn ${activeNav === item.id ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveNav(item.id);
                  setDrawerOpen(false);
                }}
              >
                <span>{item.label}</span>
                {item.id === 'messages' && unreadMessages > 0 && (
                  <span className="cms-nav-badge">{unreadMessages}</span>
                )}
              </button>
            ))}
          </div>
        ))}
      </aside>

      <div className="cms-main">
        <header className="cms-topbar">
          <div className="cms-topbar-left">
            <button
              type="button"
              className="cms-menu-btn"
              aria-label="Toggle CMS menu"
              onClick={() => setDrawerOpen((v) => !v)}
            >
              ☰
            </button>
            <div>
              <h1 className="cms-page-title">{activeTitle}</h1>
              <div style={{ fontSize: '11px', color: 'var(--cms-muted)' }}>
                {session.email} · {isSupabaseConfigured ? 'Supabase Cloud' : 'Local Sync Active'} · Auto-synced
              </div>
            </div>
          </div>

          <div className="cms-topbar-actions">
            {onExitAdmin ? (
              <button type="button" className="cms-btn" onClick={onExitAdmin}>
                View Portfolio
              </button>
            ) : (
              <a className="cms-btn" href="http://localhost:5173/">
                View Portfolio (5173)
              </a>
            )}
            <a className="cms-btn" href="/">
              View 3D Hall
            </a>
            <button
              type="button"
              className="cms-btn"
              onClick={async () => {
                await signOutCmsAdmin();
                setSession(null);
              }}
            >
              Log Out
            </button>
          </div>
        </header>

        <main className="cms-content">
          {loading ? (
            <div className="cms-card">Loading CMS workspace…</div>
          ) : (
            <>
              {activeNav === 'visual-editor' && (
                <VisualSiteEditor snapshot={snapshot} actorEmail={session.email} showToast={showToast} />
              )}

              {(activeNav === 'dashboard' ||
                activeNav === 'messages' ||
                activeNav === 'backup' ||
                activeNav === 'users' ||
                activeNav === 'integrations') && (
                <OpsAdminSections
                  section={activeNav}
                  snapshot={snapshot}
                  actorEmail={session.email}
                  onNavigate={(id) => setActiveNav(id as NavId)}
                  showToast={showToast}
                />
              )}

              {activeNav === 'media' && (
                <MediaLibrarySection snapshot={snapshot} actorEmail={session.email} showToast={showToast} />
              )}

              {activeNav === 'player' && (
                <PlayerCustomizationSection snapshot={snapshot} actorEmail={session.email} showToast={showToast} />
              )}

              {activeNav === 'embed' && (
                <EmbedBuilderSection snapshot={snapshot} showToast={showToast} />
              )}

              {activeNav === 'clients' && (
                <ClientsDirectorySection showToast={showToast} />
              )}

              {(activeNav === 'skills' ||
                activeNav === 'works' ||
                activeNav === 'packages' ||
                activeNav === 'testimonials' ||
                activeNav === 'about') && (
                <ContentCrudSections
                  section={activeNav}
                  snapshot={snapshot}
                  actorEmail={session.email}
                  showToast={showToast}
                />
              )}

              {(activeNav === 'settings' ||
                activeNav === 'page-builder' ||
                activeNav === 'theme') && (
                <SitePageThemeSections
                  section={activeNav}
                  snapshot={snapshot}
                  actorEmail={session.email}
                  showToast={showToast}
                />
              )}
            </>
          )}
        </main>
      </div>

      {toast && (
        <div role="status" className={`cms-toast ${toast.type === 'success' ? 'is-success' : 'is-error'}`}>
          {toast.text}
        </div>
      )}
    </div>
  );
}
