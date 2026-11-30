const SITE = 'https://react-chartjs-2.js.org'

/**
 * Calls the callback for every link of the tree, including the links inside JSX of MDX files.
 * @param {import('hast').Parent} node - The node to walk.
 * @param {(link: import('hast').Element) => void} callback - What to do with a link.
 */
function visitLinks(node, callback) {
  for (const child of node.children ?? []) {
    if (child.type === 'element' && child.tagName === 'a') {
      callback(child)
    }

    if ('children' in child) {
      visitLinks(child, callback)
    }
  }
}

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

export function rehypeTrailingSlash() {
  return tree => visitLinks(tree, (link) => {
    const href = addTrailingSlash(link.properties?.href)

    if (href) {
      link.properties.href = href
    }
  })
}

/**
 * Opens links to other sites in a new tab, as the Docusaurus website did.
 * @returns {(tree: import('hast').Root) => void} The transformer of the page.
 */
export function rehypeExternalLinks() {
  return tree => visitLinks(tree, (link) => {
    const { href } = link.properties ?? {}

    if (typeof href === 'string' && /^https?:\/\//.test(href) && !href.startsWith(SITE)) {
      link.properties.target = '_blank'
      link.properties.rel = ['noopener', 'noreferrer']
    }
  })
}
