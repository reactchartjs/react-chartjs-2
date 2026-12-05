import {
  cp,
  glob,
  readFile,
  rm,
  writeFile
} from 'node:fs/promises'
import {
  join,
  relative
} from 'node:path'

// The examples show the sandboxes built by `pnpm sandboxes:build` in the root of the repository
const sandboxesRoot = new URL('../../sandboxes/', import.meta.url).pathname
const targetRoot = new URL('../public/sandboxes/', import.meta.url).pathname

// A sandbox alone is a chart without text, so search engines should index the example that embeds it.
// Only the copy changes: StackBlitz opens the sandbox from the repository as it is
async function hideFromSearch(page, sandbox) {
  const html = await readFile(page, 'utf8')

  if (!html.includes('</head>')) {
    throw new Error(`No </head> in ${page}`)
  }

  const title = html.includes('<title>') ? '' : `<title>Preview of the ${sandbox} example</title>`

  await writeFile(page, html.replace('</head>', `<meta name="robots" content="noindex" />${title}</head>`))
}

await rm(targetRoot, {
  recursive: true,
  force: true
})

let count = 0

for await (const dist of glob(join(sandboxesRoot, '*/*/dist'))) {
  const sandbox = relative(sandboxesRoot, dist).replace(/\/dist$/, '')
  const target = join(targetRoot, sandbox)

  await cp(dist, target, {
    recursive: true
  })
  await hideFromSearch(join(target, 'index.html'), sandbox)
  count++
}

if (!count) {
  throw new Error('No built sandboxes found: run `pnpm sandboxes:build` in the root of the repository first.')
}

console.info(`Copied ${count} sandboxes`)
