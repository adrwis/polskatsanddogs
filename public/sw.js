const CACHE_NAME = 'kamcia-v2';
const OFFLINE_URL = '/polskatsanddogs/offline.html';

const PRECACHE_URLS = [
  OFFLINE_URL,
  '/polskatsanddogs/',
  '/polskatsanddogs/favicon-kamcia.svg',
  '/polskatsanddogs/icon-192x192.png',
  '/polskatsanddogs/apple-touch-icon.png',
  '/polskatsanddogs/bg-paws.svg',
  '/polskatsanddogs/hero-pets.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.mode !== 'navigate') return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request).then((cached) => cached || caches.match(OFFLINE_URL))
    )
  );
});
