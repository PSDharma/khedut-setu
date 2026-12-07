const STATIC_CACHE = 'khedut-setu-static-v10.0.0-pro';
const CDN_CACHE = 'khedut-setu-cdn-v10.0.0-pro';
const MAX_CDN_ENTRIES = 64;
const NAV_TIMEOUT_MS = 6500;
const ASSET_TIMEOUT_MS = 10000;

const CORE_ASSETS = [
  './',
  './index.html',
  './ks-data.js',
  './ks-db.js',
  './manifest.json',
  './icon-192.png',
];

const ALLOWED_CDN_HOSTS = new Set([
  'cdn.tailwindcss.com',
  'cdn.jsdelivr.net',
  'unpkg.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
]);

// Never cache live APIs, auth endpoints, weather telemetry, or AI responses
const NEVER_CACHE_HOSTS = [
  'supabase.co',
  'data.gov.in',
  'generativelanguage.googleapis.com',
  'api.open-meteo.com',
  'geocoding-api.open-meteo.com',
  'api.bigdatacloud.net',
  'nominatim.openstreetmap.org',
];

function isSensitiveHost(hostname) {
  return NEVER_CACHE_HOSTS.some((h) => hostname === h || hostname.endsWith('.' + h));
}

async function trimCache(cacheName, maxItems) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    if (keys.length > maxItems) {
      await Promise.all(keys.slice(0, keys.length - maxItems).map((k) => cache.delete(k)));
    }
  } catch {}
}

function fetchWithTimeout(request, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(request, { signal: controller.signal }).finally(() => clearTimeout(timer));
}

function offlineFallbackResponse() {
  const html = `<!DOCTYPE html><html lang="gu"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KHEDUT SETU v10.0 PRO — Offline</title><style>body{font-family:system-ui,sans-serif;background:#f5f2eb;color:#102a2e;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:20px;text-align:center}.card{background:#fff;border:1px solid rgba(15,118,110,0.2);border-radius:24px;padding:28px;max-width:390px;box-shadow:0 16px 36px rgba(7,46,51,0.12)}button{background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;border:0;border-radius:14px;padding:12px 24px;font-weight:700;cursor:pointer;margin-top:14px}</style></head><body><div class="card"><h2>🌾 KHEDUT SETU v10.0 PRO</h2><p>હાલ ઇન્ટરનેટ બંધ છે. કૃપા કરીને નેટવર્ક ચાલુ કરી ફરી પ્રયાસ કરો.</p><p style="font-size:12px;color:#516b6e">You are offline. Reconnect and reload.</p><button onclick="location.reload()">🔄 Retry / રિફ્રેશ</button></div></body></html>`;
  return new Response(html, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}

// P1 RELIABILITY: Do NOT auto-skipWaiting() during install!
// Wait for explicit user confirmation via the "New Update Ready" banner to avoid losing in-progress forms.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then(async (cache) => {
      await Promise.allSettled(
        CORE_ASSETS.map(async (url) => {
          const res = await fetchWithTimeout(new Request(url, { cache: 'no-cache' }), ASSET_TIMEOUT_MS);
          if (res && res.status === 200) await cache.put(url, res.clone());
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
            .filter((k) => k !== STATIC_CACHE && k !== CDN_CACHE)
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

  let reqUrl;
  try {
    reqUrl = new URL(req.url);
  } catch {
    return;
  }

  if (reqUrl.protocol !== 'http:' && reqUrl.protocol !== 'https:') return;
  if (isSensitiveHost(reqUrl.hostname)) return;

  const isSameOrigin = reqUrl.origin === self.location.origin;
  if (isSameOrigin && reqUrl.pathname.endsWith('/sw.js')) return;

  const isAllowedCdn = ALLOWED_CDN_HOSTS.has(reqUrl.hostname);
  if (!isSameOrigin && !isAllowedCdn) return;

  const isHtml = req.mode === 'navigate' || req.destination === 'document';
  if (isSameOrigin && isHtml) {
    event.respondWith(
      fetchWithTimeout(req, NAV_TIMEOUT_MS)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(STATIC_CACHE).then((c) => c.put('./index.html', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req)
            .then((r) => r || caches.match('./index.html'))
            .then((r) => r || caches.match('./'))
            .then((r) => r || offlineFallbackResponse())
        )
    );
    return;
  }

  const targetCache = isSameOrigin ? STATIC_CACHE : CDN_CACHE;
  event.respondWith(
    caches.open(targetCache).then(async (cache) => {
      const cached = await cache.match(req);
      const networkPromise = fetchWithTimeout(req, ASSET_TIMEOUT_MS)
        .then((res) => {
          if (res && (res.status === 200 || res.type === 'opaque')) {
            cache.put(req, res.clone()).catch(() => {});
            if (targetCache === CDN_CACHE) trimCache(CDN_CACHE, MAX_CDN_ENTRIES);
          }
          return res;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }
      const netRes = await networkPromise;
      return netRes || new Response('', { status: 504 });
    })
  );
});
