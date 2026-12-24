// keeps the little start page, so that the site also opens where there is no signal
const SHELL = 'kanshan-shell', FILES = ['./', 'm.json', 'i192.png', 'i512.png', 'dawn-p.webp', 'dawn-l.webp'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES))); });
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (u.origin !== location.origin || e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') e.respondWith(fetch(e.request, {cache: 'no-cache', signal: AbortSignal.timeout(4000)}).then(r => { if (r.ok && !u.search) { const k = r.clone(); caches.open(SHELL).then(c => c.put('./', k)); } return r; }).catch(async () => await caches.match('./', {cacheName: SHELL}) || Response.error()));
  else if (/\/(m\.json|i\d+\.png|dawn-[pl]\.webp)$/.test(u.pathname)) e.respondWith(caches.match(e.request, {cacheName: SHELL}).then(r => r || fetch(e.request)));
});
