
const CACHE = 'face-1uqs373', LIST = ["./","manifest.webmanifest","icon-192.png","icon-512.png","assets/index-DP1cynRh.js","assets/web-BahAWnZo.js","assets/web-DaNJgnWr.js","assets/web-r_zs_mkO.js","assets/web-xpms8u5h.js","assets/index-DV3QOhh-.css"]
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(LIST.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())))
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('face-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('message', (e) => { if (Array.isArray(e.data)) e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(e.data.filter((u) => new URL(u).origin === location.origin).map((u) => c.add(u))))) })
const save = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)) } return res }
self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return
  if (req.mode === 'navigate') e.respondWith(fetch(req.url, { cache: 'no-cache' }).then((r) => save('./', r)).catch(() => caches.match('./')))
  else e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => save(req, r))))
})
