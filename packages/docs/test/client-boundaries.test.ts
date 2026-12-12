import { readFileSync, readdirSync } from 'node:fs'
import { expect, test } from 'vitest'

const dist = new URL('../dist/', import.meta.url)
const src = new URL('../src/', import.meta.url)
const clients = readdirSync(src, { recursive: true })
  .filter((file) => /\.tsx?$/u.test(file))
  .filter((file) =>
    /^['"]use client['"]/u.test(readFileSync(new URL(file, src), 'utf8')),
  )
  .map((file) => file.replace(/\.tsx?$/u, ''))
  .sort()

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

  expect(clients.length).toBeGreaterThan(0)
  expect(boundaries).toEqual(clients.map((name) => `${name}.${ext}`))
})
