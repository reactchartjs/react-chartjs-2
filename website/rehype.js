/**
 * Appends the trailing slash to internal links of pages, so they lead straight to the page
 * instead of a redirect: `/docs/migration-to-v4#tree-shaking` becomes `/docs/migration-to-v4/#tree-shaking`.
 * Links to files, anchors and other sites stay as they are.
 * @param {string} href - The link.
 * @returns {string | undefined} The link with the slash, or nothing to keep it.
 */
function addTrailingSlash(href) {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) {
    return undefined
  }

  const [, pathname, rest = ''] = href.match(/^([^?#]*)(.*)$/)

  if (pathname.endsWith('/') || /\.[^/]+$/.test(pathname)) {
    return undefined
  }

  return `${pathname}/${rest}`
}

/**
 * @param {import('hast').Parent} node - The node to walk.
 */
function visitLinks(node) {
  for (const child of node.children ?? []) {
    if (child.type === 'element') {
      if (child.tagName === 'a') {
        const href = addTrailingSlash(child.properties?.href)

        if (href) {
          child.properties.href = href
        }
      }

      visitLinks(child)
    }
  }
}

export function rehypeTrailingSlash() {
  return visitLinks
}
