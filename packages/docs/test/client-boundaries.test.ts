import { readFileSync, readdirSync } from 'node:fs'
import { expect, test } from 'vitest'

const dist = new URL('../dist/', import.meta.url)
const clients = [
  'next/document-lang-sync',
  'theme/components/docs-rail-scroll',
  'theme/components/docs-scroll-reset',
  'theme/components/docs-toc',
]

test.each(['mjs', 'cjs'])('preserves client boundaries in %s output', (ext) => {
  const boundaries = readdirSync(dist, { recursive: true })
    .filter((file) => file.endsWith(`.${ext}`))
    .filter((file) => {
      const code = readFileSync(new URL(file, dist), 'utf8')
      return /^(?:\s|\/\*[\s\S]*?\*\/)*(?:['"]use strict['"];\s*)?['"]use client['"];/u.test(
        code,
      )
    })
    .sort()

  expect(boundaries).toEqual(clients.map((name) => `${name}.${ext}`))
})
