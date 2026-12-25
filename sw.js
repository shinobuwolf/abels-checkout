// Offline support. Only caches the locked files; content stays encrypted.
const CACHE = 'abels-checkout-my31wv5q';
const FILES = ['./', './index.html', './app.enc', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './fonts/Fredoka-latin-ext.woff2', './fonts/Fredoka-latin.woff2', './fonts/JetBrainsMono-latin-ext.woff2', './fonts/JetBrainsMono-latin.woff2', './fonts/fonts.css'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
