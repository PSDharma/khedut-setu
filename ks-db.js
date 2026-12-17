/* KHEDUT SETU AI v12.0 PRO — Self-Healing IndexedDB Cache & Strict Multi-User Outbox Engine */
(() => {
  'use strict';
  const DB_NAME = 'khedut_setu_v10_db';
  const DB_VERSION = 2;
  const STORE_CACHE = 'kv_cache';
  const STORE_OUTBOX = 'outbox_queue';
  const MAX_CACHE_ENTRIES = 120;
  const MAX_OUTBOX_ATTEMPTS = 5;

  let dbPromise = null;

  function makeMutationId() {
    try {
      if (window.crypto && typeof window.crypto.randomUUID === 'function') {
        return window.crypto.randomUUID();
      }
    } catch {}
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : ((r & 0x3) | 0x8)).toString(16);
    });
  }

  function openDb() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);

    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(STORE_CACHE)) {
            const c = db.createObjectStore(STORE_CACHE, { keyPath: 'key' });
            c.createIndex('ts', 'ts', { unique: false });
          } else {
            const c = ev.target.transaction.objectStore(STORE_CACHE);
            if (!c.indexNames.contains('ts')) c.createIndex('ts', 'ts', { unique: false });
          }
          if (!db.objectStoreNames.contains(STORE_OUTBOX)) {
            const st = db.createObjectStore(STORE_OUTBOX, { keyPath: 'id' });
            st.createIndex('createdAt', 'createdAt', { unique: false });
          }
        };
        req.onblocked = () => { dbPromise = null; resolve(null); };
        req.onsuccess = () => {
          const db = req.result;
          db.onversionchange = () => { try { db.close(); } catch {} dbPromise = null; };
          db.onclose = () => { dbPromise = null; };
          resolve(db);
        };
        req.onerror = () => { dbPromise = null; resolve(null); };
      } catch {
        dbPromise = null;
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function pruneCache(db) {
    try {
      const tx = db.transaction(STORE_CACHE, 'readwrite');
      const st = tx.objectStore(STORE_CACHE);
      const all = await new Promise((res) => {
        const r = st.getAll();
        r.onsuccess = () => res(Array.isArray(r.result) ? r.result : []);
        r.onerror = () => res([]);
      });
      if (all.length > MAX_CACHE_ENTRIES) {
        all.sort((a, b) => (a.ts || 0) - (b.ts || 0));
        all.slice(0, all.length - MAX_CACHE_ENTRIES).forEach((row) => st.delete(row.key));
      }
    } catch {}
  }

  async function setCache(key, data) {
    const db = await openDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_CACHE, 'readwrite');
        tx.objectStore(STORE_CACHE).put({ key: String(key), ts: Date.now(), data });
        tx.oncomplete = () => { pruneCache(db); resolve(true); };
        tx.onerror = () => resolve(false);
      } catch { resolve(false); }
    });
  }

  async function getCache(key, maxAgeMs = 86400000) {
    const db = await openDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_CACHE, 'readwrite');
        const st = tx.objectStore(STORE_CACHE);
        const req = st.get(String(key));
        req.onsuccess = () => {
          const rec = req.result;
          if (!rec) { resolve(null); return; }
          if (maxAgeMs > 0 && Date.now() - Number(rec.ts || 0) > maxAgeMs) {
            try { st.delete(String(key)); } catch {}
            resolve(null);
            return;
          }
          resolve({ data: rec.data, ts: rec.ts });
        };
        req.onerror = () => resolve(null);
      } catch { resolve(null); }
    });
  }

  async function clearCache() {
    const db = await openDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_CACHE, 'readwrite');
        tx.objectStore(STORE_CACHE).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch { resolve(false); }
    });
  }

  async function registerBackgroundSync() {
    try {
      if ('serviceWorker' in navigator && 'SyncManager' in window) {
        const reg = await navigator.serviceWorker.ready;
        if (reg && reg.sync) await reg.sync.register('khedut-outbox-sync');
      }
    } catch {}
  }

  async function enqueueOutbox(table, op, payload, label = '', userId = '') {
    const ownerUid = String(
      userId ||
      (payload && (payload.submitted_by || payload.supplier_id || payload.seller_id || payload.buyer_id)) ||
      ''
    ).trim();
    if (!ownerUid) return null;

    const db = await openDb();
    if (!db) return null;
    const mutationId = makeMutationId();
    const safePayload = payload && typeof payload === 'object' ? Object.assign({}, payload) : payload;
    if (safePayload && typeof safePayload === 'object' && !safePayload.client_mutation_id) {
      safePayload.client_mutation_id = mutationId;
    }
    const item = {
      id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      clientMutationId: mutationId,
      userId: ownerUid,
      table: String(table),
      op: String(op || 'insert'),
      payload: safePayload,
      label: String(label || table).slice(0, 80),
      attempts: 0,
      lastError: '',
      createdAt: Date.now(),
    };
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_OUTBOX, 'readwrite');
        tx.objectStore(STORE_OUTBOX).put(item);
        tx.oncomplete = () => { registerBackgroundSync(); resolve(item); };
        tx.onerror = () => resolve(null);
      } catch { resolve(null); }
    });
  }

  async function listOutbox(userId) {
    const cleanUid = String(userId || '').trim();
    if (!cleanUid) return [];
    const db = await openDb();
    if (!db) return [];
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_OUTBOX, 'readonly');
        const req = tx.objectStore(STORE_OUTBOX).getAll();
        req.onsuccess = () => {
          const all = Array.isArray(req.result) ? req.result : [];
          const rows = all.filter((r) => r && r.userId && String(r.userId) === cleanUid);
          rows.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
          resolve(rows);
        };
        req.onerror = () => resolve([]);
      } catch { resolve([]); }
    });
  }

  async function purgeOutboxForUser(userId) {
    const cleanUid = String(userId || '').trim();
    if (!cleanUid) return false;
    const db = await openDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_OUTBOX, 'readwrite');
        const st = tx.objectStore(STORE_OUTBOX);
        const req = st.getAll();
        req.onsuccess = () => {
          const all = Array.isArray(req.result) ? req.result : [];
          all.forEach((row) => {
            if (!row || !row.userId || String(row.userId) === cleanUid) st.delete(row.id);
          });
        };
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch { resolve(false); }
    });
  }

  async function recordOutboxFailure(id, errMsg = '', isPermanent = false) {
    const db = await openDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_OUTBOX, 'readwrite');
        const st = tx.objectStore(STORE_OUTBOX);
        const req = st.get(String(id));
        req.onsuccess = () => {
          const item = req.result;
          if (!item) { resolve(false); return; }
          item.attempts = (Number(item.attempts) || 0) + 1;
          item.lastError = String(errMsg || '').slice(0, 140);
          if (isPermanent || item.attempts >= MAX_OUTBOX_ATTEMPTS) {
            st.delete(item.id);
          } else {
            st.put(item);
          }
          resolve(true);
        };
        req.onerror = () => resolve(false);
      } catch { resolve(false); }
    });
  }

  async function removeOutbox(id) {
    const db = await openDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_OUTBOX, 'readwrite');
        tx.objectStore(STORE_OUTBOX).delete(String(id));
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch { resolve(false); }
    });
  }

  window.KS_DB = Object.freeze({
    VERSION: '12.0-pro',
    setCache,
    getCache,
    clearCache,
    enqueueOutbox,
    listOutbox,
    purgeOutboxForUser,
    recordOutboxFailure,
    markOutboxAttempt: recordOutboxFailure,
    removeOutbox,
  });
})();

