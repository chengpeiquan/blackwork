## [0.3.1](https://github.com/chengpeiquan/blackwork/compare/machine@0.3.0...machine@0.3.1) (2027-01-01)

### Features

- **directives:** return an optional `date` (`YYYY-MM-DD`) from `resolveArticle` to pass the publication date to `article-card` in Markdown and MDX. The HTML fallback for feeds still includes the linked title and description ([6c31ca3](https://github.com/chengpeiquan/blackwork/commit/6c31ca3)).

# [0.3.0](https://github.com/chengpeiquan/blackwork/compare/machine@0.2.3...machine@0.3.0) (2027-01-01)

### Features

- **directives:** use `resolveArticle` and `resolveCollection` to turn `::article[slug]` and `::collection[id]` into linked recommendations in Markdown and MDX. Collections show three items by default. For feeds, supply absolute URLs and omit the card renderers ([c7ebcd0](https://github.com/chengpeiquan/blackwork/commit/c7ebcd0)).

### Bug Fixes

- **mdx:** use supported responsive breakpoints for figures in the default renderer and Next.js adapter ([97bbd7f](https://github.com/chengpeiquan/blackwork/commit/97bbd7f)).

### Documentation

- Use the bundled `llms.txt` to choose between the compiler, client runtime and Next.js adapter. The adapter example now uses public imports.

## [0.2.3](https://github.com/chengpeiquan/blackwork/compare/machine@0.2.2...machine@0.2.3) (2026-12-13)

### Bug Fixes

- **code-block:** preserve the client boundary around `CodeBlock` when rendering Markdown or MDX on the server. The copy button stays interactive without making the entire page a Client Component ([084e2ea](https://github.com/chengpeiquan/blackwork/commit/084e2ea)).

## [0.2.2](https://github.com/chengpeiquan/blackwork/compare/machine@0.2.1...machine@0.2.2) (2026-08-22)

### Bug Fixes

- **code-block:** keep copy controls compatible with Blackwork 0.12 by using Lucide icons directly ([02b5747](https://github.com/chengpeiquan/blackwork/commit/02b5747))

## [0.2.1](https://github.com/chengpeiquan/blackwork/compare/machine@0.2.0...machine@0.2.1) (2026-08-15)

### Bug Fixes

- **code-block:** stop extra blank lines between shiki lines ([abee702](https://github.com/chengpeiquan/blackwork/commit/abee7027376fec3b25a28861483eaab06c589261))
- **video:** keep markdown video letterbox black ([41f528b](https://github.com/chengpeiquan/blackwork/commit/41f528bab4e1d58a204480398fa9d1bb60108c25))

### Features

- **code-block:** share shiki dual-theme styles ([2179953](https://github.com/chengpeiquan/blackwork/commit/21799531828123887002a77d64dea87bcddb1abc))
- **video:** allow markdown aspect and class on video directives ([6006045](https://github.com/chengpeiquan/blackwork/commit/6006045cf70d319076ad3b011d9ee633d61e1904))

# [0.2.0](https://github.com/chengpeiquan/blackwork/compare/machine@0.1.1...machine@0.2.0) (2026-05-01)

### Features

- **machine:** export Tailwind CSS v4 entry ([ba96105](https://github.com/chengpeiquan/blackwork/commit/ba96105a0e4a3e052ee9eed4fbb0b4c1869e5762))

## [0.1.1](https://github.com/chengpeiquan/blackwork/compare/v0.9.0...v0.1.1) (2026-04-29)

### Bug Fixes

- **figure:** change display property from inline-block to block for better layout consistency ([614204b](https://github.com/chengpeiquan/blackwork/commit/614204b592bb9ef8dce142c4f7d74edb316d42d9))

# [0.1.0](https://github.com/chengpeiquan/blackwork/compare/v0.9.0...v0.1.0) (2026-04-26)

### Features

- **machine:** add content engine for markdown, MDX, and Next.js docs ([27c5255](https://github.com/chengpeiquan/blackwork/commit/27c5255df8edc0063b83f638a04a79318ae50635))
