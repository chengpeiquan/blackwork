## [0.9.1](https://github.com/chengpeiquan/blackwork/compare/docs@0.9.0...docs@0.9.1) (2027-01-01)

### Changes

- **article-cards:** `::article[path]` now renders a compact reference with a left border, an optional thumbnail and a full, wrapping title. The publication date replaces the summary when available. Collections keep their summaries ([e2cd653](https://github.com/chengpeiquan/blackwork/commit/e2cd653)).

### Dependencies

- Update `@blackwork/machine` to `0.3.1` to pass publication dates to article cards.

# [0.9.0](https://github.com/chengpeiquan/blackwork/compare/docs@0.8.2...docs@0.9.0) (2027-01-01)

### Features

- **article-cards:** reference one page with `::article[path]` or recommend a directory with `::collection[path]`. Customize `ArticleCard`, `ArticleCollectionCard` and `ArticleRow` through `@blackwork/docs/runtime` ([e426fe9](https://github.com/chengpeiquan/blackwork/commit/e426fe9)).
- **prose:** improve mobile titles, heading hierarchy, inline links and code. Table cells now wrap while headers and row labels stay on one line ([25d55d8](https://github.com/chengpeiquan/blackwork/commit/25d55d8)).

### Documentation

- Use the bundled `llms.txt` to find configuration, routing, theme and runtime entry points.

### Dependencies

- Update `@blackwork/machine` to `0.3.0` for article and collection directives.

## [0.8.2](https://github.com/chengpeiquan/blackwork/compare/docs@0.8.1...docs@0.8.2) (2026-12-13)

### Dependencies

- Update `@blackwork/machine` to `0.2.3` to preserve the `CodeBlock` client boundary on server-rendered documentation pages.

## [0.8.1](https://github.com/chengpeiquan/blackwork/compare/docs@0.8.0...docs@0.8.1) (2026-12-12)

### Bug Fixes

- **next-adapter:** fix loading the Next.js adapter in native ESM environments without changing the public API ([61b7f1c](https://github.com/chengpeiquan/blackwork/commit/61b7f1c)).

# [0.8.0](https://github.com/chengpeiquan/blackwork/compare/docs@0.7.0...docs@0.8.0) (2026-12-01)

### Features

- **toc:** support glass drawers through `MobileDocsToc.appearance`, preserving the default appearance when omitted ([e1b9d43](https://github.com/chengpeiquan/blackwork/commit/e1b9d43))

### Styles

- **typography:** share long-form reading defaults across content and documentation pages: 1rem text, 1.85 line height, 2rem paragraph spacing, and 3rem figure spacing, with tighter spacing inside list items ([bb2709c](https://github.com/chengpeiquan/blackwork/commit/bb2709c))

### Dependencies

- Require `blackwork >=0.15.1` for the glass drawer transition fixes

# [0.7.0](https://github.com/chengpeiquan/blackwork/compare/docs@0.6.1...docs@0.7.0) (2026-11-15)

### Features

- **table-of-contents:** support shared Button variants, including glass, through `MobileDocsToc.triggerVariant` ([7aeec25](https://github.com/chengpeiquan/blackwork/commit/7aeec25))

### Bug Fixes

- **markdown-tables:** fill the content width and keep long cells on one line inside the shared horizontal ScrollArea, with keyboard scrolling and consistent scrollbar styling ([c516d8f](https://github.com/chengpeiquan/blackwork/commit/c516d8f))

### Dependencies

- Require `blackwork >=0.15.0` for horizontal ScrollArea support.

## [0.6.1](https://github.com/chengpeiquan/blackwork/compare/docs@0.6.0...docs@0.6.1) (2026-10-06)

### Bug Fixes

- **header-navigation:** select only the most specific active header route when multiple navigation links share a section, preserving locale-aware section fallback ([1e60862](https://github.com/chengpeiquan/blackwork/commit/1e6086251f2a0e1f2e4b1f5a4618abb90eb994fe))

# [0.6.0](https://github.com/chengpeiquan/blackwork/compare/docs@0.5.0...docs@0.6.0) (2026-09-17)

### Features

- **docs-theme:** support glass appearance and home previews ([c58a009](https://github.com/chengpeiquan/blackwork/commit/c58a00982f21a7be0cfeb2332f95fa6256cd3fec))

# [0.5.0](https://github.com/chengpeiquan/blackwork/compare/docs@0.4.2...docs@0.5.0) (2026-08-22)

### Bug Fixes

- **content-config:** reload content configuration without retaining stale Jiti require cache entries ([6a11f15](https://github.com/chengpeiquan/blackwork/commit/6a11f15))
- **localization:** set the route locale before hydration and keep it synchronized during navigation

### Features

- **home:** support linked badge images with localized alternative text
- **header:** render configured social links through the shared layout controls
- **localization:** support localized home content and shared documentation chrome labels
- **header-nav:** add configurable and locale-aware header navigation ([25c6402](https://github.com/chengpeiquan/blackwork/commit/25c6402))
- **mdx:** render fenced code blocks with the default shared CodeBlock component ([28b6518](https://github.com/chengpeiquan/blackwork/commit/28b6518))

## [0.4.2](https://github.com/chengpeiquan/blackwork/compare/docs@0.4.1...docs@0.4.2) (2026-08-15)

### Bug Fixes

- **video:** style raw video elements with a black letterbox ([0411cae](https://github.com/chengpeiquan/blackwork/commit/0411cae0303d2547569002e95013020463d663ea))

### Features

- **code-block:** share shiki dual-theme styles ([8ee828c](https://github.com/chengpeiquan/blackwork/commit/8ee828cfe76cd34c19ce0f3b37681715813dae67))

## [0.4.1](https://github.com/chengpeiquan/blackwork/compare/docs@0.4.0...docs@0.4.1) (2026-05-03)

### Bug Fixes

- **toc:** restore mobile outline scrolling ([a3276e5](https://github.com/chengpeiquan/blackwork/commit/a3276e5f4ab24d48d85617fb152429f734e7b8e2))

# [0.4.0](https://github.com/chengpeiquan/blackwork/compare/docs@0.3.0...docs@0.4.0) (2026-05-01)

### Features

- **tailwind-entry:** expose docs source styles ([e317236](https://github.com/chengpeiquan/blackwork/commit/e31723612ba9ae3d101257641afe5a2d3d89eab1))

# [0.3.0](https://github.com/chengpeiquan/blackwork/compare/docs@0.2.0...docs@0.3.0) (2026-04-29)

### Bug Fixes

- **layout:** keep active toc item visible ([52b607c](https://github.com/chengpeiquan/blackwork/commit/52b607cbc14a784e54608bf3f80f3e4d9fcb8765))

### Features

- **layout:** refine content shell toc behavior ([f453763](https://github.com/chengpeiquan/blackwork/commit/f453763ea97acaf79dcca948214e1a05c943a818))

# [0.2.0](https://github.com/chengpeiquan/blackwork/compare/v0.9.0...v0.2.0) (2026-04-27)

### Features

- **docs-navigation:** add mobile docs controls ([6de9a96](https://github.com/chengpeiquan/blackwork/commit/6de9a969dfff918bec94e6f184cc6de414564d64))
- **i18n:** sync docs document lang across app and export ([954112e](https://github.com/chengpeiquan/blackwork/commit/954112eedc4dc23e38d2cefb356a82b6bbb14cc6))
- **search:** add docs header actions and pagefind metadata ([f0aee20](https://github.com/chengpeiquan/blackwork/commit/f0aee20203c5cf2dda6881a9fab73adc0232223e))

# [0.1.0](https://github.com/chengpeiquan/blackwork/compare/v0.9.0...v0.1.0) (2026-04-26)

### Features

- **docs:** add next-first docs package and starter app ([b336308](https://github.com/chengpeiquan/blackwork/commit/b33630822c34f32d0b49567c32306c27c53136be))
