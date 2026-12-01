import { defineRouteMiddleware } from '@astrojs/starlight/route-data'

export const onRequest = defineRouteMiddleware(({ locals, site }) => {
  const { id, head } = locals.starlightRoute

  // The 404 page of Starlight is not in the collection, so src/pages/og has no image for it
  if (id === '404') {
    return
  }

  // The home page has the id `index` in the collection
  const image = new URL(`/og/${id || 'index'}.png`, site).href

  head.push({
    tag: 'meta',
    attrs: {
      property: 'og:image',
      content: image
    }
  })
})
