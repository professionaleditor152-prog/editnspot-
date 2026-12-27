import { useEffect, useRef, useState } from 'react';
import { collection, doc, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '../firebase';
import { getDemoPath, subscribeDemoStore } from '../lib/demoStore';

export function useCollection(path, fallbackData = [], orderField = 'order') {
  const fallbackRef = useRef(fallbackData);
  fallbackRef.current = fallbackData;

  const [demoTick, setDemoTick] = useState(0);
  const [data, setData] = useState(() => {
    if (!isFirebaseConfigured && path) {
      const demo = getDemoPath(path);
      if (Array.isArray(demo)) return demo;
    }
    return fallbackData;
  });
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [fromFirestore, setFromFirestore] = useState(false);

  useEffect(() => {
    if (isFirebaseConfigured) return undefined;
    return subscribeDemoStore(() => setDemoTick((t) => t + 1));
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !db || !path) {
      const demo = path ? getDemoPath(path) : undefined;
      setData(Array.isArray(demo) ? demo : fallbackRef.current);
      setLoading(false);
      setFromFirestore(false);
      return undefined;
    }

    setLoading(true);
    setData(fallbackRef.current);
    const segments = path.split('/').filter(Boolean);
    const colRef = collection(db, ...segments);
    const q = orderField ? query(colRef, orderBy(orderField, 'asc')) : colRef;

    const unsub = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
          setData(rows);
          setFromFirestore(true);
        } else {
          setData(fallbackRef.current);
          setFromFirestore(false);
        }
        setLoading(false);
      },
      () => {
        setData(fallbackRef.current);
        setFromFirestore(false);
        setLoading(false);
      }
    );

    return () => unsub();
  }, [path, orderField, demoTick]);

  const demoOverride = !isFirebaseConfigured && path ? getDemoPath(path) : undefined;
  const resolvedData = !isFirebaseConfigured
    ? Array.isArray(demoOverride)
      ? demoOverride
      : fallbackData
    : data;

  return { data: resolvedData, loading, fromFirestore };
}

export function useDocument(path, fallbackData = {}) {
  const fallbackRef = useRef(fallbackData);
  fallbackRef.current = fallbackData;

  const [demoTick, setDemoTick] = useState(0);
  const [data, setData] = useState(() => {
    if (!isFirebaseConfigured && path) {
      const demo = getDemoPath(path);
      if (demo && typeof demo === 'object') return { ...fallbackData, ...demo };
    }
    return fallbackData;
  });
  const [loading, setLoading] = useState(isFirebaseConfigured);

  useEffect(() => {
    if (isFirebaseConfigured) return undefined;
    return subscribeDemoStore(() => setDemoTick((t) => t + 1));
  }, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !db || !path) {
      const demo = path ? getDemoPath(path) : undefined;
      setData(demo && typeof demo === 'object' ? { ...fallbackRef.current, ...demo } : fallbackRef.current);
      setLoading(false);
      return undefined;
    }

    const segments = path.split('/').filter(Boolean);
    if (segments.length < 2 || segments.length % 2 !== 0) {
      setData(fallbackRef.current);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    const docRef = doc(db, ...segments);
    const unsub = onSnapshot(
      docRef,
      (snap) => {
        if (snap.exists()) {
          setData({ ...fallbackRef.current, ...snap.data() });
        } else {
          setData(fallbackRef.current);
        }
        setLoading(false);
      },
      () => {
        setData(fallbackRef.current);
        setLoading(false);
      }
    );

    return () => unsub();
  }, [path, demoTick]);

  const demoOverride = !isFirebaseConfigured && path ? getDemoPath(path) : undefined;
  const resolvedData = !isFirebaseConfigured
    ? demoOverride && typeof demoOverride === 'object'
      ? { ...fallbackData, ...demoOverride }
      : fallbackData
    : data;

  return { data: resolvedData, loading };
}
