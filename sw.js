// تجيب النسخة الجديدة إذا فيه نت، وإلا تفتح المحفوظة
self.addEventListener('install', e => e.waitUntil(caches.open('chess').then(c => c.addAll(['./', 'config.js']))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(
    fetch(e.request)
      .then(r => {
        if (r.ok) { const copy = r.clone(); caches.open('chess').then(c => c.put(e.request, copy)); }
        return r;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
