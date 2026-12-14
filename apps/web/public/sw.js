// A raiz é a página de apresentação (/inicio/), sempre buscada na rede; o pré-cache guarda só o app.
const CACHE = 'conneck-v5'
const SHELL = ['/index.html', '/logo.png', '/mascote.svg', '/marca/logo-mini.webp', '/marca/logo-transparente.webp', '/icon-192.png', '/manifest.webmanifest']

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/')) return
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/index.html')))
    return
  }
  e.respondWith(
    caches.match(e.request).then(
      (hit) =>
        hit ||
        fetch(e.request).then((res) => {
          if (res.ok && url.pathname.startsWith('/assets/')) {
            const copia = res.clone()
            caches.open(CACHE).then((c) => c.put(e.request, copia))
          }
          return res
        }),
    ),
  )
})

self.addEventListener('push', (e) => {
  let dados = { titulo: 'ConneCK', link: '/' }
  try {
    dados = e.data.json()
  } catch (_) {}
  e.waitUntil(self.registration.showNotification(dados.titulo, { icon: '/icon-192.png', badge: '/icon-192.png', data: dados.link }))
})

self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  e.waitUntil(self.clients.openWindow(e.notification.data || '/'))
})
