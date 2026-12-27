import React, { useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase';
import PortfolioTab from './PortfolioTab';
import ExperienceTab from './ExperienceTab';
import ClientsTab from './ClientsTab';
import TestimonialsTab from './TestimonialsTab';
import NumbersTab from './NumbersTab';
import SettingsTab from './SettingsTab';
import './AdminPanel.css';

const TABS = [
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'experience', label: 'Experience' },
  { id: 'clients', label: 'Clients' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'numbers', label: 'Numbers' },
  { id: 'settings', label: 'Settings' },
];

export default function AdminPanel({ onExitAdmin }) {
  const [user, setUser] = useState(null);
  const [demoAuthed, setDemoAuthed] = useState(false);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState('portfolio');
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState(null);
  const saveRef = useRef(null);

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthReady(true);
      return undefined;
    }
    const unsub = onAuthStateChanged(auth, (current) => {
      setUser(current);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    const onBeforeUnload = (e) => {
      if (!dirty) return;
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [dirty]);

  const handleStatus = (type, text) => {
    setStatus({ type, text });
  };

  const handleSwitchTab = (tabId) => {
    if (tabId === activeTab) return;
    if (dirty && !window.confirm('You have unsaved changes. Discard them and switch tabs?')) {
      return;
    }
    setDirty(false);
    setStatus(null);
    setActiveTab(tabId);
  };

  const handleViewSite = () => {
    if (dirty && !window.confirm('You have unsaved changes. Leave Admin without saving?')) {
      return;
    }
    if (typeof onExitAdmin === 'function') {
      onExitAdmin();
    } else {
      window.location.hash = '';
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    if (!isFirebaseConfigured || !auth) {
      setDemoAuthed(true);
      return;
    }
    setLoggingIn(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      setLoginError(err.message || 'Sign in failed. Check email and password.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    if (dirty && !window.confirm('You have unsaved changes. Log out without saving?')) {
      return;
    }
    setDirty(false);
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    } else {
      setDemoAuthed(false);
    }
  };

  const isAuthenticated = isFirebaseConfigured ? Boolean(user) : demoAuthed;

  if (!authReady) {
    return (
      <div className="adm-shell">
        <div className="adm-login-wrap">
          <p className="adm-hint">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="adm-shell">
        <div className="adm-login-wrap">
          <div className="adm-login-card">
            <h1 className="adm-login-title">Admin Login</h1>
            <p className="adm-login-sub">
              EDITNSPOT — Video Editing Portfolio Manager
            </p>

            {!isFirebaseConfigured && (
              <div className="adm-status is-info">
                Firebase config is not pasted yet in <code>src/firebase.js</code>. You can enter
                local browser preview mode below, or connect Firebase first (see{' '}
                <code>README-setup.md</code>).
              </div>
            )}

            {loginError && <div className="adm-status is-error">{loginError}</div>}

            {isFirebaseConfigured ? (
              <form onSubmit={handleLogin}>
                <div className="adm-field">
                  <label className="adm-label" htmlFor="adm-email">
                    Admin Email
                  </label>
                  <input
                    id="adm-email"
                    type="email"
                    required
                    className="adm-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label" htmlFor="adm-pass">
                    Password
                  </label>
                  <input
                    id="adm-pass"
                    type="password"
                    required
                    className="adm-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="adm-row" style={{ justifyContent: 'space-between', marginTop: 18 }}>
                  <button type="button" className="adm-btn" onClick={handleViewSite}>
                    ← View site
                  </button>
                  <button type="submit" className="adm-btn adm-btn--gold" disabled={loggingIn}>
                    {loggingIn ? 'Signing in...' : 'Sign in'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="adm-row" style={{ justifyContent: 'space-between', marginTop: 18 }}>
                <button type="button" className="adm-btn" onClick={handleViewSite}>
                  ← View site
                </button>
                <button
                  type="button"
                  className="adm-btn adm-btn--gold"
                  onClick={() => setDemoAuthed(true)}
                >
                  Open Local Demo Admin
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="adm-shell">
      <header className="adm-topbar">
        <div className="adm-topbar-inner">
          <div className="adm-topbar-left">
            <h1 className="adm-brand">Admin</h1>
            <span className={`adm-dirty-pill ${dirty ? 'is-dirty' : 'is-clean'}`}>
              {dirty ? 'Unsaved changes' : 'All saved'}
            </span>
          </div>

          <div className="adm-topbar-actions">
            <button
              type="button"
              className="adm-btn adm-btn--gold"
              onClick={() => saveRef.current?.()}
            >
              Save changes
            </button>
            <button type="button" className="adm-btn" onClick={handleViewSite}>
              View site
            </button>
            <button type="button" className="adm-btn adm-btn--danger" onClick={handleLogout}>
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="adm-main">
        {!isFirebaseConfigured && (
          <div className="adm-status is-info">
            Local Demo Mode: changes save to your browser&apos;s localStorage and update the
            portfolio live. Paste your Firebase keys in <code>src/firebase.js</code> to persist to
            the cloud.
          </div>
        )}

        <nav className="adm-tabs" aria-label="Admin sections">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`adm-tab ${activeTab === t.id ? 'is-active' : ''}`}
              onClick={() => handleSwitchTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </nav>

        {status && <div className={`adm-status is-${status.type}`}>{status.text}</div>}

        {activeTab === 'portfolio' && (
          <PortfolioTab
            onDirtyChange={setDirty}
            onStatus={handleStatus}
            registerSave={(fn) => {
              saveRef.current = fn;
            }}
          />
        )}
        {activeTab === 'experience' && (
          <ExperienceTab
            onDirtyChange={setDirty}
            onStatus={handleStatus}
            registerSave={(fn) => {
              saveRef.current = fn;
            }}
          />
        )}
        {activeTab === 'clients' && (
          <ClientsTab
            onDirtyChange={setDirty}
            onStatus={handleStatus}
            registerSave={(fn) => {
              saveRef.current = fn;
            }}
          />
        )}
        {activeTab === 'testimonials' && (
          <TestimonialsTab
            onDirtyChange={setDirty}
            onStatus={handleStatus}
            registerSave={(fn) => {
              saveRef.current = fn;
            }}
          />
        )}
        {activeTab === 'numbers' && (
          <NumbersTab
            onDirtyChange={setDirty}
            onStatus={handleStatus}
            registerSave={(fn) => {
              saveRef.current = fn;
            }}
          />
        )}
        {activeTab === 'settings' && (
          <SettingsTab
            onDirtyChange={setDirty}
            onStatus={handleStatus}
            registerSave={(fn) => {
              saveRef.current = fn;
            }}
          />
        )}
      </main>
    </div>
  );
}
