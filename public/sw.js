const CACHE_NAME = 'menu-seminggu-v1';

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/belanja',
  '/fonts/inter-400-normal.woff2',
  '/fonts/inter-500-normal.woff2',
  '/fonts/inter-600-normal.woff2',
  '/fonts/inter-700-normal.woff2',
  '/fonts/lora-400-italic.woff2',
  '/fonts/lora-500-normal.woff2',
  '/fonts/lora-600-normal.woff2',
  '/fonts/lora-700-normal.woff2',
  '/images/ayam-kecap-sayur-bening.jpg',
  '/images/nasi-goreng-telur.jpg',
  '/images/tahu-kecap-tumis-kangkung.jpg',
  '/images/logo-leaf.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // For SPA navigation requests (like /belanja or /), return index.html if offline
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => {
        return caches.match('/index.html') || caches.match('/');
      })
    );
    return;
  }

  // Cache first with network fallback for assets
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).then((networkResponse) => {
        if (
          !networkResponse ||
          networkResponse.status !== 200 ||
          networkResponse.type !== 'basic'
        ) {
          return networkResponse;
        }
        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });
        return networkResponse;
      });
    })
  );
});
