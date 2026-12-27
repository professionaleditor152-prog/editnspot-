import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import VideoEditingPortfolio from './VideoEditingPortfolio';
import SeoHead from './components/SeoHead';

const AdminCMS = lazy(() => import('@cms/AdminCMS'));

const LEGACY_HASH_ROUTES = new Set([
  '/portfolio',
  '/testimonials',
  '/services',
  '/contact',
  '/about',
  '/blog',
  '/clients',
  '/video-editing',
  '/website-development',
  '/digital-marketing',
  '/photography-videography',
  '/admin',
]);

function LegacyHashSync() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash || '';
    if (hash === '#admin' || hash === '#/admin') {
      navigate('/admin', { replace: true });
      return;
    }
    if (hash === '#/') {
      navigate('/', { replace: true });
      return;
    }
    if (hash.startsWith('#/')) {
      const candidate = `/${hash.slice(2).split(/[/?#]/)[0].toLowerCase()}`;
      if (LEGACY_HASH_ROUTES.has(candidate) && location.pathname !== candidate) {
        navigate(candidate, { replace: true });
      }
    }
  }, [location.pathname, navigate]);

  return null;
}

function AppRoutes() {
  const navigate = useNavigate();

  return (
    <>
      <LegacyHashSync />
      <Routes>
        <Route
          path="/admin/*"
          element={
            <Suspense
              fallback={
                <div style={{ minHeight: '100vh', background: '#16131b', color: '#f3b562', display: 'grid', placeItems: 'center' }}>
                  Loading Full CMS…
                </div>
              }
            >
              <SeoHead
                pathname="/admin"
                title="Admin CMS | EDITNSPOT"
                description="Protected administration area for EDITNSPOT."
                noindex
              />
              <AdminCMS onExitAdmin={() => navigate('/')} />
            </Suspense>
          }
        />
        <Route path="/*" element={<VideoEditingPortfolio onBack={() => navigate(-1)} />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
