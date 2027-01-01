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

## Install

```bash
pnpm add @blackwork/machine blackwork react react-dom
```

Use React 19+. See the [entry guide](./llms.txt) for the compiler, client
runtime and Next.js adapter.

## Usage

```tsx
import { compile } from '@blackwork/machine/server'

const result = await compile(`# Hello`)

console.log(result.html, result.headings)
```

Use `parseFrontmatter` when you only need metadata and the uncompiled body.
For React output, `Markdown` and `MDXContent` from `@blackwork/machine` return
the compiled element. Only compile trusted MDX: it executes JavaScript.

## Article References

Use `::article[slug]` on a separate line in Markdown or MDX. Supply a
`resolveArticle` function that returns metadata or `null` for unknown slugs.
The resolver can be asynchronous. Register an `article-card` component to
render interactive cards, or omit it for a plain linked title and description.
Set `date` to the publication date (`YYYY-MM-DD`) for renderers that display it.
Use absolute URLs when generating feeds. The plain HTML fallback keeps the
description even when the card displays a date instead.

```ts
import { compile } from '@blackwork/machine'

const { html } = await compile('::article[overview]', {
  resolveArticle: (slug) =>
    slug === 'overview'
      ? { href: 'https://example.com/overview', title: 'Overview', date: '2021-02-18' }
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
import { Markdown, defaultComponents, mergeComponents } from '@blackwork/machine'

const components = mergeComponents(defaultComponents, {
  strong: 'mark',
})

await Markdown({
  source: 'Read **this** first.',
  components,
})
```

## Next Adapter

For Next.js projects, `@blackwork/machine/next-adapter` provides helpers to wire
up `next/image`, navigation links, and a custom `CodeBlock` without tying the
core package to Next.js. Use `createNextComponents` for a full component map.
Use `createNextComponentOverrides` with `mergeDocsComponents` when extending an
existing Docs renderer.

```tsx
import { CodeBlock, Markdown } from '@blackwork/machine'
import { createNextComponents } from '@blackwork/machine/next-adapter'
import Image from 'next/image'
import Link from 'next/link'
import type { PropsWithChildren } from 'react'

const ExternalLink = ({ href, children }: PropsWithChildren<{ href: string }>) => (
  <a href={href}>{children}</a>
)

const AdapterImage = ({ src, alt, ...props }: Record<string, unknown>) => {
  if (typeof src !== 'string' || !src) return null
  return <Image {...props} src={src} alt={typeof alt === 'string' ? alt : ''} />
}

const components = createNextComponents({
  CodeBlock,
  ExternalLink,
  Image: AdapterImage,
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
