// غيّر رقم النسخة كل ما تحدّث الملفات عشان الموبايلات تاخد التحديث
const VERSION = 'v1';
const CACHE = 'sports-app-' + VERSION;
const FILES = ['./','./index.html','./database.js','./manifest.webmanifest','./122.png','./123.png','./212.png',
  './icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// الشبكة أولاً (عشان البيانات تتحدث لو فيه نت)، ولو مفيش نت يفتح من الكاش
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
