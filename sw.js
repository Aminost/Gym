/* Satz service worker: app shell cache-first; fonts, RepDB and Free Exercise DB data/pictures cached at runtime (offline after first view). Bump VERSION on every release. */
const VERSION = 'satz-v7.0';
const SHELL = ['./', 'index.html', 'css/app.css', 'js/figure.js', 'js/motions.js', 'js/library.js', 'js/repdb.js', 'js/fedb.js', 'js/plans.js', 'js/app.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  const isRepDB = url.hostname === 'exercise-dataset.com';
  const isFEDB = (url.hostname === 'cdn.jsdelivr.net' || url.hostname === 'raw.githubusercontent.com') && url.pathname.includes('free-exercise-db');
  if (url.origin !== location.origin && !isFont && !isRepDB && !isFEDB) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => {
    const net = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined));
    return hit || net;
  }));
});
