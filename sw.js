
const CACHE = 'face-1k4wm31', LIST = ["./","manifest.webmanifest","icon-192.png","icon-512.png","assets/index-CahxBVZN.js","assets/web-B_PlOG_Q.js","assets/web-C7zyC-vF.js","assets/web-CNL_-YI_.js","assets/web-CaUHJkqc.js","assets/index-Cw6RuvV_.css"]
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
