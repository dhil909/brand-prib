// Service Worker DHILZZ PWA
const CACHE = 'dhilzz-v2';
const FILES = ['/', '/index.html', '/foto-gue.jpg', '/manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request).catch(() => caches.match('/index.html')))
  );
});