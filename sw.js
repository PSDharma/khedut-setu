/* Samvidhan Shilp v4.3.0 APEX ZERO-CUTOFF PRO — Hardened Offline Service Worker */
const CACHE_PREFIX = 'samvidhan-shilp-';
const STATIC_CACHE = 'samvidhan-shilp-static-v4.3.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

const NEVER_CACHE_HOSTS = [
  'supabase.co',
  'generativelanguage.googleapis.com',
  'challenges.cloudflare.com'
];

function isSensitiveHost(hostname) {
  return NEVER_CACHE_HOSTS.some((h) => hostname === h || hostname.endsWith('.' + h));
}

function fetchWithTimeout(request, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

async function isAuthenticAppShell(response) {
  if (!response || response.status !== 200 || response.type !== 'basic') return false;
  const ct = (response.headers.get('content-type') || '').toLowerCase();
  if (!ct.includes('text/html')) return false;
  try {
    const html = await response.clone().text();
    return html.includes('SAMVIDHAN_SHILP_SHELL_OK_V4_3');
  } catch {
    return false;
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map(async (url) => {
          const res = await fetchWithTimeout(new Request(url, { cache: 'no-cache' }), 6000);
          if (res && res.status === 200) {
            if (url === './' || url === './index.html') {
              if (await isAuthenticAppShell(res)) {
                await cache.put(url, res.clone());
              }
            } else {
              await cache.put(url, res.clone());
            }
          }
        })
      );
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith(CACHE_PREFIX) && k !== STATIC_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (isSensitiveHost(url.hostname)) return;

  // Fast 1.8s timeout + Captive-Portal-Safe HTML validation for offline SOS resilience
  if (req.mode === 'navigate') {
    event.respondWith(
      fetchWithTimeout(req, 1800)
        .then(async (res) => {
          if (await isAuthenticAppShell(res)) {
            const copy = res.clone();
            caches.open(STATIC_CACHE).then((c) => c.put('./index.html', copy));
            return res;
          }
          const cached = await caches.match('./index.html');
          return cached || res;
        })
        .catch(async () => {
          const cached = await caches.match('./index.html');
          if (cached) return cached;
          return caches.match('./');
        })
    );
    return;
  }

  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const netFetch = fetch(req)
          .then((res) => {
            if (res && res.status === 200 && res.type === 'basic') {
              const copy = res.clone();
              caches.open(STATIC_CACHE).then((c) => c.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || netFetch;
      })
    );
  }
});
