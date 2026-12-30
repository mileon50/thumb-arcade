const CACHE_NAME = 'thumb-arcade-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icon.svg', './privacidad.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});
