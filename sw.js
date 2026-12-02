const CACHE_NAME = 'kambajob-v1';
const ASSETS = [
  '/kamba-job/',
  '/kamba-job/index.html',
  '/kamba-job/ICON.jpg',
  '/kamba-job/Logotipo1.jpg',
  '/kamba-job/logo2.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
