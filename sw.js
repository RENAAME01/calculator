const CACHE_NAME = 'god-calc-v3.9.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './dist/output.css?v=3.9.0',
  './src/vendor/three.min.js',
  './src/js/sound.js?v=3.9.0',
  './src/js/calculator.js?v=3.9.0',
  './src/js/currency.js?v=3.9.0',
  './src/js/birthday.js?v=3.9.0',
  './src/js/units.js?v=3.9.0',
  './src/js/health.js?v=3.9.0',
  './src/js/finance.js?v=3.9.0',
  './src/js/share-card.js?v=3.9.0',
  './src/js/scene.js?v=3.9.0',
  './src/js/main.js?v=3.9.0',
  './assets/favicon.svg',
  './assets/favicon-32.png',
  './assets/favicon-16.png',
  './assets/apple-touch-icon.png',
  './assets/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin || url.pathname.endsWith('.apk')) {
    return;
  }

  // Network-first for HTML documents so releases never stay stuck on stale markup.
  if (req.mode === 'navigate' || req.destination === 'document') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
