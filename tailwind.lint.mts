import { readFileSync } from 'node:fs'
import { tailwindcss } from '@bassist/lint/tailwindcss'

const styles = readFileSync(
  new URL('./packages/blackwork/src/styles/globals.css', import.meta.url),
  'utf8',
)
const classes = new Set(
  Array.from(styles.matchAll(/\.(bw-[a-z0-9-]+)/gu), (match) => match[1]),
)

export default tailwindcss({
  entryPoint: './docs/src/app/globals.css',
  whitelist: [
    'dark',
    'not-prose',
    'toaster',
    'shiki',
    'line',
    'language-tsx',
    ...classes,
  ],
})
