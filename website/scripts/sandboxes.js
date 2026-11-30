import {
  cp,
  glob,
  rm
} from 'node:fs/promises'
import {
  join,
  relative
} from 'node:path'

// The examples show the sandboxes built by `pnpm sandboxes:build` in the root of the repository
const sandboxesRoot = new URL('../../sandboxes/', import.meta.url).pathname
const targetRoot = new URL('../public/sandboxes/', import.meta.url).pathname

await rm(targetRoot, {
  recursive: true,
  force: true
})

let count = 0

for await (const dist of glob(join(sandboxesRoot, '*/*/dist'))) {
  const sandbox = relative(sandboxesRoot, dist).replace(/\/dist$/, '')

  await cp(dist, join(targetRoot, sandbox), {
    recursive: true
  })
  count++
}

if (!count) {
  throw new Error('No built sandboxes found: run `pnpm sandboxes:build` in the root of the repository first.')
}

console.info(`Copied ${count} sandboxes`)
