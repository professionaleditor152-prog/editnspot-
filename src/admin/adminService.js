import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { db, isFirebaseConfigured, storage } from '../firebase';
import { getDemoPath, writeDemoCollection, writeDemoDocument } from '../lib/demoStore';
import { isPlayableVideo } from '../lib/youtube';

export function makeId(prefix = 'item') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export async function loadCollectionData(path, fallback = []) {
  if (!isFirebaseConfigured || !db) {
    const demo = getDemoPath(path);
    return Array.isArray(demo) ? structuredClone(demo) : structuredClone(fallback);
  }
  const segments = path.split('/').filter(Boolean);
  const colRef = collection(db, ...segments);
  const snap = await getDocs(query(colRef, orderBy('order', 'asc')));
  if (snap.empty) return structuredClone(fallback);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function loadDocumentData(path, fallback = {}) {
  if (!isFirebaseConfigured || !db) {
    const demo = getDemoPath(path);
    return demo ? { ...fallback, ...structuredClone(demo) } : structuredClone(fallback);
  }
  const segments = path.split('/').filter(Boolean);
  const snap = await getDoc(doc(db, ...segments));
  if (!snap.exists()) return structuredClone(fallback);
  return { ...fallback, ...snap.data() };
}

export async function saveCollectionData(path, items) {
  const normalized = items.map((item, idx) => ({
    ...item,
    id: item.id || makeId('doc'),
    order: idx,
  }));

  if (!isFirebaseConfigured || !db) {
    writeDemoCollection(path, normalized);
    return normalized;
  }

  const segments = path.split('/').filter(Boolean);
  const colRef = collection(db, ...segments);
  const existing = await getDocs(colRef);
  const keepIds = new Set(normalized.map((i) => i.id));
  const batch = writeBatch(db);

  existing.docs.forEach((d) => {
    if (!keepIds.has(d.id)) {
      batch.delete(d.ref);
    }
  });

  normalized.forEach((item) => {
    const { id, ...fields } = item;
    batch.set(doc(db, ...segments, id), fields);
  });

  await batch.commit();
  return normalized;
}

export async function saveDocumentData(path, data) {
  if (!isFirebaseConfigured || !db) {
    writeDemoDocument(path, data);
    return data;
  }
  const segments = path.split('/').filter(Boolean);
  await setDoc(doc(db, ...segments), data, { merge: true });
  return data;
}

export async function savePortfolioData(categories, videosByCat, removedCatIds = []) {
  const normalizedCats = categories.map((cat, idx) => {
    const vids = (videosByCat[cat.id] || []).map((v, vIdx) => ({
      ...v,
      id: v.id || makeId('vid'),
      order: vIdx,
    }));
    const firstValid = vids.find((v) => isPlayableVideo(v.url));
    return {
      cat: {
        id: cat.id,
        name: cat.name.trim(),
        order: idx,
        videoCount: vids.length,
        firstVideoUrl: firstValid ? firstValid.url.trim() : vids[0]?.url?.trim() || '',
      },
      vids,
    };
  });

  if (!isFirebaseConfigured || !db) {
    writeDemoCollection(
      'portfolio',
      normalizedCats.map((entry) => entry.cat)
    );
    normalizedCats.forEach(({ cat, vids }) => {
      writeDemoCollection(`portfolio/${cat.id}/videos`, vids);
    });
    return {
      categories: normalizedCats.map((e) => e.cat),
      videosByCat: Object.fromEntries(normalizedCats.map((e) => [e.cat.id, e.vids])),
    };
  }

  const existingCatsSnap = await getDocs(collection(db, 'portfolio'));
  const keepCatIds = new Set(normalizedCats.map((e) => e.cat.id));

  for (const d of existingCatsSnap.docs) {
    if (!keepCatIds.has(d.id) || removedCatIds.includes(d.id)) {
      const vidsSnap = await getDocs(collection(db, 'portfolio', d.id, 'videos'));
      for (const vd of vidsSnap.docs) {
        await deleteDoc(vd.ref);
      }
      await deleteDoc(d.ref);
    }
  }

  for (const { cat, vids } of normalizedCats) {
    const { id: catId, ...catFields } = cat;
    await setDoc(doc(db, 'portfolio', catId), catFields);

    const existingVids = await getDocs(collection(db, 'portfolio', catId, 'videos'));
    const keepVidIds = new Set(vids.map((v) => v.id));
    const batch = writeBatch(db);

    existingVids.docs.forEach((vd) => {
      if (!keepVidIds.has(vd.id)) {
        batch.delete(vd.ref);
      }
    });

    vids.forEach((v) => {
      const { id: vidId, ...vidFields } = v;
      batch.set(doc(db, 'portfolio', catId, 'videos', vidId), vidFields);
    });

    await batch.commit();
  }

  return {
    categories: normalizedCats.map((e) => e.cat),
    videosByCat: Object.fromEntries(normalizedCats.map((e) => [e.cat.id, e.vids])),
  };
}

export function uploadAdminFile(file, folder = 'uploads', onProgress) {
  const MAX_BYTES = 100 * 1024 * 1024;
  if (file.size > MAX_BYTES) {
    return Promise.reject(new Error('File must be under 100 MB.'));
  }

  if (!isFirebaseConfigured || !storage) {
    return new Promise((resolve, reject) => {
      if (file.size > 4 * 1024 * 1024) {
        reject(new Error('Local demo mode only previews files under 4 MB. Connect Firebase Storage for 100 MB uploads.'));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        onProgress?.(100);
        resolve(String(reader.result));
      };
      reader.onerror = () => reject(new Error('Could not read file.'));
      reader.readAsDataURL(file);
    });
  }

  return new Promise((resolve, reject) => {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storageRef = ref(storage, `${folder}/${Date.now()}-${safeName}`);
    const task = uploadBytesResumable(storageRef, file, {
      contentType: file.type || undefined,
    });

    task.on(
      'state_changed',
      (snapshot) => {
        const pct = Math.round((snapshot.bytesTransferred / Math.max(snapshot.totalBytes, 1)) * 100);
        onProgress?.(pct);
      },
      (err) => reject(err),
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref);
          resolve(url);
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}

export function moveArrayItem(arr, index, delta) {
  const nextIdx = index + delta;
  if (nextIdx < 0 || nextIdx >= arr.length) return arr;
  const copy = [...arr];
  const [picked] = copy.splice(index, 1);
  copy.splice(nextIdx, 0, picked);
  return copy;
}
