import { Suspense, lazy, useEffect, useState } from 'react';
import TestimonialHallWidget from './components/TestimonialHallWidget';
import './styles/widget.css';

const AdminPage = lazy(() => import('./admin/AdminPage'));

function isAdminPath(): boolean {
  if (typeof window === 'undefined') return false;
  const p = window.location.pathname.replace(/\/+$/, '');
  return p === '/admin' || window.location.hash === '#/admin';
}

export default function App() {
  const [admin, setAdmin] = useState(isAdminPath);

  useEffect(() => {
    const sync = () => setAdmin(isAdminPath());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  if (admin) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[#231F29] font-mono text-xs uppercase tracking-widest text-[#F2ECE2]/70">
            Loading Admin…
          </div>
        }
      >
        <AdminPage />
      </Suspense>
    );
  }

  return (
    <main className="h-screen w-screen overflow-hidden bg-[#231F29]">
      <TestimonialHallWidget />
    </main>
  );
}
