/* 第一次打開時把整個 App 存進手機，之後先用存好的，沒有網路也能開 */
const V = 'course-1f04c93f42', FILES = ["./", "app.bin", "manifest.json", "huninn.woff2", "wenkai.woff2", "icon-180.png", "icon-192.png"];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('course-') && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(V).then(c => e.request.mode === 'navigate' ? c.match('./') : c.match(e.request)).then(r => r || fetch(e.request)));
});
