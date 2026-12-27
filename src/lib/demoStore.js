const STORAGE_KEY = 'naveen_portfolio_demo_v1';
const DEMO_EVENT = 've-demo-store-updated';

export function readDemoStore() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function writeDemoCollection(path, items) {
  if (typeof window === 'undefined') return;
  const store = readDemoStore();
  store[path] = items;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  window.dispatchEvent(new CustomEvent(DEMO_EVENT, { detail: { path } }));
}

export function writeDemoDocument(path, docData) {
  if (typeof window === 'undefined') return;
  const store = readDemoStore();
  store[path] = docData;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  window.dispatchEvent(new CustomEvent(DEMO_EVENT, { detail: { path } }));
}

export function getDemoPath(path) {
  const store = readDemoStore();
  return Object.prototype.hasOwnProperty.call(store, path) ? store[path] : undefined;
}

export function subscribeDemoStore(callback) {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener(DEMO_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(DEMO_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}
