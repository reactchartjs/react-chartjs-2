// Makes example pages opened with `?stackblitz` cross-origin isolated, which the StackBlitz editor needs
// and GitHub Pages cannot do with headers. `credentialless` keeps the ads and analytics of the page working.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

self.addEventListener('fetch', (event) => {
  const { request } = event

  if (request.mode !== 'navigate' || !new URL(request.url).searchParams.has('stackblitz')) {
    return
  }

  event.respondWith(fetch(request).then((response) => {
    if (response.status === 0) {
      return response
    }

    const headers = new Headers(response.headers)

    headers.set('Cross-Origin-Embedder-Policy', 'credentialless')
    headers.set('Cross-Origin-Opener-Policy', 'same-origin')

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    })
  }))
})
