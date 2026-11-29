
const CACHE = 'face-gp9zws', LIST = ["./","manifest.webmanifest","icon-192.png","icon-512.png","assets/index-ACJyd_Q4.js","assets/web-BM8xmP-g.js","assets/web-CYdqaBvu.js","assets/web-ClFp4w3g.js","assets/web-CmJ3Smbj.js","assets/index-D9XliNlh.css"]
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
