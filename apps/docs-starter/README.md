# Docs Starter

`apps/docs-starter` is the starter template for `@blackwork/docs`.

Structure:

- `content.config.ts` for content root and locale configuration
- `docs.config.ts` for site copy and MDX component wiring
- `src/contents/**` for Markdown and MDX content
- `src/app/layout.tsx` and `src/app/[[...slug]]/page.tsx` as thin Next.js wrappers
- `src/mdx/components/**` for local MDX component overrides

## Commands

```bash
pnpm --filter @blackwork/docs-starter dev
pnpm --filter @blackwork/docs-starter build
pnpm --filter @blackwork/docs-starter build:static
pnpm --filter @blackwork/docs-starter start
pnpm --filter @blackwork/docs-starter start:static
pnpm --filter @blackwork/docs-starter test
```

The starter prebuilds `@blackwork/docs` before `dev`, `build`, `build:static`, and `test`, so local package changes are picked up automatically.

Use `start` to preview the regular Next.js server build in `.next-build`.
Use `start:static` after `build:static` to preview the static export in `.next-static` (including `pagefind` assets).

## Required Files

```text
content.config.ts
docs.config.ts
src/app/layout.tsx
src/app/[[...slug]]/page.tsx
src/contents/
src/mdx/components/
```

## Template Shape

```text
src/
  app/
    layout.tsx
    [[...slug]]/
      page.tsx
      redirects/
  contents/
    en/
      index.mdx
      guide/getting-started.md
    zh/
      index.mdx
      guide/getting-started.md
  mdx/
    components/
      callout.tsx
      fade-preview.tsx
```

## Configuration

Edit `content.config.ts` to control:

- default locale and locale list
- default-locale redirect behavior
- optional section layouts by top-level content directory
- optional manual sidebars for docs sections

Edit `docs.config.ts` to control:

- site title and description
- top navigation via `theme.nav`
- MDX component overrides

`next.config.ts` auto-discovers `content.config.ts` through
`withBlackworkDocs()`, so no manual content-config imports are needed.

If a project later needs blog-style pages alongside docs-style pages, add
section rules in `content.config.ts`:

```ts
export const docsContentConfig = {
  root: 'src/contents',
  defaultLocale: 'en',
  sections: {
    guide: {
      layout: 'docs',
    },
    article: {
      layout: 'content',
    },
  },
}
```

`guide/**` will keep the docs sidebar, while `article/**` will render the
content layout without it.

To customize the sidebar order or add external links, pass a manual tree:

```ts
export const docsContentConfig = {
  root: 'src/contents',
  defaultLocale: 'en',
  sections: {
    guide: {
      layout: 'docs',
      sidebar: [
        {
          type: 'group',
          label: {
            en: 'Foundations',
            zh: '基础',
          },
          items: [
            {
              type: 'item',
              href: '/guide',
            },
            {
              type: 'item',
              href: '/guide/getting-started',
              label: {
                en: 'Quickstart',
                zh: '快速开始',
              },
            },
          ],
        },
        {
          type: 'group',
          label: {
            en: 'Resources',
            zh: '资源',
          },
          items: [
            {
              type: 'item',
              href: 'https://example.com/changelog',
              label: {
                en: 'Changelog',
                zh: '更新日志',
              },
            },
          ],
        },
      ],
    },
  },
}
```

This tree controls the section's left sidebar, header/footer navigation, and
pager order. External links appear in the sidebar and are skipped by the pager.
Missing internal pages throw an error with the section, locale, and invalid
`href`.

## Tailwind

The starter uses Tailwind CSS v4 and imports Blackwork's v4 theme tokens from the app stylesheet:

```css
@import 'tailwindcss';
@import 'tw-animate-css';
@import 'blackwork/tailwind.css';
@import '@blackwork/docs/tailwind.css';
@plugin '@tailwindcss/typography';
```
