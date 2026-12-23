# blackwork workspace

A pnpm workspace for Blackwork UI and its companion packages.

## Packages

- `blackwork`
  Blackwork Tattoo style React UI layout for blogs, documentation sites, and other content-driven websites.
- `@blackwork/machine`
  A tattoo-machine-inspired Markdown and MDX engine for Blackwork.
- `@blackwork/docs`
  A Next.js-first docs framework built on top of `blackwork` and `@blackwork/machine`.

## Layering

- `blackwork` provides the UI primitives, shared styles, and Tailwind theme.
- `@blackwork/machine` handles Markdown and MDX compilation plus renderer merging.
- `@blackwork/docs` handles content discovery, locale routing, metadata, navigation, theme layouts, and Next.js integration.

If you are building a documentation site, start with `@blackwork/docs`.
Use `@blackwork/machine` directly only when you want Markdown or MDX rendering without the docs-site runtime.

## Documentation

`docs` is the official Blackwork documentation site, sibling to `apps`.
It deploys as a static export to GitHub Pages at
https://ui.chengpeiquan.com.

```bash
pnpm dev
pnpm docs:build
pnpm docs:preview
```

## Starter

`apps/docs-starter` is the starter template for `@blackwork/docs`.

The starter is also available through Create Preset. Blackwork maintains the
preset rules in `presets/docs-starter.json`; Create Preset handles scaffolding
and dependency versions.

Create a standalone documentation site with the published CLI (Node.js, Git,
and pnpm are required):

```bash
pnpm create preset init my-docs --from https://raw.githubusercontent.com/chengpeiquan/blackwork/main/presets/docs-starter.json
cd my-docs
pnpm install
pnpm dev
```

The generated project uses published npm dependencies. Run `pnpm build` to
export the site and generate its search index in `.next-static`, then
`pnpm start` to preview it at http://localhost:4300.
See the [documentation site guide](https://ui.chengpeiquan.com/docs-starter/)
for template features and setup, and [Create Preset](https://preset.js.org)
for the preset configuration contract.

Key template files:

- `apps/docs-starter/docs.config.ts`
- `apps/docs-starter/src/app/layout.tsx`
- `apps/docs-starter/src/app/[[...slug]]/page.tsx`
- `apps/docs-starter/src/contents/**`
- `apps/docs-starter/src/mdx/components/**`

## Development

```bash
pnpm install
pnpm lint
pnpm test
pnpm build
pnpm build machine
```

The `blackwork` package source lives in `packages/blackwork`.
