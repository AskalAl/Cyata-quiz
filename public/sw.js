const CACHE_NAME = 'cyata-quiz-v1'

self.addEventListener('install', (event) => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    })()
  )
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return
  // Skip dev/HMR and range requests
  if (url.pathname.startsWith('/@vite') || url.pathname.startsWith('/@react-refresh')) return
  if (req.headers && req.headers.has('range')) return

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req)
      if (cached) return cached
      try {
        const res = await fetch(req)
        // Do not cache partial content (e.g., video range 206)
        if (res && res.ok && res.status === 200) cache.put(req, res.clone())
        return res
      } catch (e) {
        return cached || Response.error()
      }
    })
  )
})


