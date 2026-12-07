/* KHEDUT SETU AI v10.0 PRO — IndexedDB Cache & Offline Outbox Sync Engine */
(() => {
  'use strict';
  const DB_NAME = 'khedut_setu_v10_db';
  const DB_VERSION = 1;
  const STORE_CACHE = 'kv_cache';
  const STORE_OUTBOX = 'outbox_queue';

  let dbPromise = null;

  function openDb() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (ev) => {
          const db = ev.target.result;
          if (!db.objectStoreNames.contains(STORE_CACHE)) {
            db.createObjectStore(STORE_CACHE, { keyPath: 'key' });
          }
          if (!db.objectStoreNames.contains(STORE_OUTBOX)) {
            const st = db.createObjectStore(STORE_OUTBOX, { keyPath: 'id' });
            st.createIndex('createdAt', 'createdAt', { unique: false });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function setCache(key, data) {
    const db = await openDb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_CACHE, 'readwrite');
        tx.objectStore(STORE_CACHE).put({ key: String(key), ts: Date.now(), data });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch {
        resolve(false);
      }
    });
  }

  async function getCache(key, maxAgeMs = 86400000) {
    const db = await openDb();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_CACHE, 'readonly');
        const req = tx.objectStore(STORE_CACHE).get(String(key));
        req.onsuccess = () => {
          const rec = req.result;
          if (!rec || (maxAgeMs > 0 && Date.now() - Number(rec.ts || 0) > maxAgeMs)) {
            resolve(null);
            return;
          }
          resolve({ data: rec.data, ts: rec.ts });
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function enqueueOutbox(table, op, payload, label = '') {
    const db = await openDb();
    const item = {
      id: `q_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      table: String(table),
      op: String(op || 'insert'),
      payload,
      label: String(label || table).slice(0, 80),
      createdAt: Date.now(),
    };
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_OUTBOX, 'readwrite');
        tx.objectStore(STORE_OUTBOX).put(item);
        tx.oncomplete = () => resolve(item);
        tx.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function listOutbox() {
    const db = await openDb();
    if (!db) return [];
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_OUTBOX, 'readonly');
        const req = tx.objectStore(STORE_OUTBOX).getAll();
        req.onsuccess = () => {
          const rows = Array.isArray(req.result) ? req.result : [];
          rows.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
          resolve(rows);
        };
        req.onerror = () => resolve([]);
      } catch {
        resolve([]);
      }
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
      } catch {
        resolve(false);
      }
    });
  }

  window.KS_DB = Object.freeze({
    setCache,
    getCache,
    enqueueOutbox,
    listOutbox,
    removeOutbox,
  });
})();
