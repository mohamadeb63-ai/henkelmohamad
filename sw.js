// شبکه اول، کش فقط برای وقتی که اینترنت قطع است؛ بنابراین بعد از هر آپدیت نیازی به هارد رفرش نیست.
const C = 'henkel-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // shortcut: Supabase و تایل‌های نقشه کش نمی‌شوند (فقط فایل‌های خود سایت)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open(C).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
