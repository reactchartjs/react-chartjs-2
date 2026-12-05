import { defineRouteMiddleware } from '@astrojs/starlight/route-data'

export const onRequest = defineRouteMiddleware(({ locals, site }) => {
  const {
    id,
    entry,
    head
  } = locals.starlightRoute

  // The 404 page of Starlight is not in the collection, so src/pages/og has no image for it
  if (id === '404') {
    return
  }

  // Starlight takes og:title from the short title of the page, such as "Line",
  // so a page that sets its <title> in the frontmatter gives social cards the same title
  const title = entry.data.head.find(({ tag }) => tag === 'title')?.content
  const ogTitle = head.find(({ tag, attrs }) => tag === 'meta' && attrs?.property === 'og:title')

  if (title && ogTitle) {
    ogTitle.attrs = {
      ...ogTitle.attrs,
      content: title
    }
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

  // Google takes the site name for search results from WebSite structured data on the home page
  if (!id) {
    head.push({
      tag: 'script',
      attrs: {
        type: 'application/ld+json'
      },
      content: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'react-chartjs-2',
        url: new URL('/', site).href
      })
    })
  }
})
