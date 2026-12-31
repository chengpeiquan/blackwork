# @blackwork/machine

<p>
  <a href='https://www.npmjs.com/package/@blackwork/machine'>
    <img src="https://img.shields.io/npm/v/@blackwork/machine?color=333&label=npm" />
  </a>
  <a href="https://www.npmjs.com/package/@blackwork/machine" target="__blank">
    <img src="https://img.shields.io/npm/dt/@blackwork/machine?color=333&label=downloads" />
  </a>
  <a href="https://github.com/chengpeiquan/blackwork" target="__blank">
    <img alt="GitHub stars" src="https://img.shields.io/github/stars/chengpeiquan/blackwork?style=social" />
  </a>
</p>

`@blackwork/machine` is a tattoo-machine-inspired Markdown and MDX engine for Blackwork-based blogs and documentation sites.

## Usage

```tsx
import { Markdown, compile } from '@blackwork/machine'

const result = await compile(`# Hello`)

// Server component usage
await Markdown({ source: '# Hello' })
```

## Article References

Use `::article[slug]` on a separate line in Markdown or MDX. Supply a
`resolveArticle` function that returns metadata or `null` for unknown slugs.
The resolver can be asynchronous. Register an `article-card` component to
render interactive cards, or omit it for a plain linked title and description.
Use absolute URLs when generating feeds.

```ts
import { compile } from '@blackwork/machine'

const { html } = await compile('::article[overview]', {
  resolveArticle: (slug) =>
    slug === 'overview'
      ? { href: 'https://example.com/overview', title: 'Overview' }
      : null,
})
```

## Article Collections

`::collection[engineering]` shows up to three articles. Use
`::collection[engineering]{limit=5}` to change the limit. Supply a synchronous
or asynchronous `resolveCollection(id)` returning `{ title, href, total, items }`.
Each item is an `ArticleReference`. Return the items in display order, excluding
the current page. Set `label` to localize the link, or omit `href` if the
collection has no landing page. Empty or unknown collections are hidden.

Register `article-collection` and `article-row` components to render cards.
Without these components, the compiler emits a title and a list of links
suitable for feed readers. Use absolute URLs for both the collection and items.

## Default Components

`@blackwork/machine` ships with a default renderer for common Markdown / MDX
elements. You can use the built-in mapping directly or merge your own overrides
on top of it.

```tsx
import { defaultComponents, mergeComponents } from '@blackwork/machine'

const components = mergeComponents(defaultComponents, {
  a: CustomLink,
})

await Markdown({
  source: '# Hello',
  components,
})
```

## Next Adapter

For Next.js projects, `@blackwork/machine/next-adapter` provides helpers to wire
up `next/image`, navigation links, and a custom `CodeBlock` without tying the
core package to Next.js.

```tsx
import { createNextComponents } from '@blackwork/machine/next-adapter'
import Image from 'next/image'
import { ExternalLink, Link } from '@/navigation'
import { CodeBlock } from '@/core/parser/components/code-block'

const components = createNextComponents({
  CodeBlock,
  ExternalLink,
  Image,
  Link,
})

await Markdown({
  source: '# Hello',
  components,
})
```

## Tailwind Setup

### Tailwind CSS v3

If your app uses Tailwind CSS and consumes runtime components from this package,
include both `blackwork` and `@blackwork/machine` build output in the content
scan:

```ts
export default {
  content: [
    './src/**/*.{js,mjs,cjs,ts,jsx,tsx,mdx}',
    './node_modules/blackwork/dist/**/*.{js,mjs,cjs}',
    './node_modules/@blackwork/machine/dist/**/*.{js,mjs,cjs}',
  ],
}
```

### Tailwind CSS v4

Import the Blackwork and machine package Tailwind entries explicitly:

```css
@import 'tailwindcss';
@import 'blackwork/tailwind.css';
@import '@blackwork/machine/tailwind.css';
```
