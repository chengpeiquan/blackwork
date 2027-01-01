import { readFileSync } from 'node:fs'
import { compile } from '@blackwork/machine/server'
import { mergeDocsComponents } from '../../mdx/merge-docs-components'
import type { NormalizedDocsConfig } from '../../config/types'
import type { DocEntry, DocsSource } from '../../source/types'

const getCompileFormat = (entry: DocEntry) => {
  return entry.format === 'mdx' ? 'mdx' : 'markdown'
}

const published = ({ frontmatter }: DocEntry) =>
  !frontmatter.draft && !frontmatter.isDraft

const toReference = ({ href, title, description, frontmatter }: DocEntry) => ({
  href,
  title,
  description,
  cover: typeof frontmatter.cover === 'string' ? frontmatter.cover : undefined,
})

export const loadDocContent = async ({
  config,
  entry,
  source,
}: {
  config: NormalizedDocsConfig
  entry: DocEntry
  source: DocsSource
}) => {
  const markdown = entry.loadSource
    ? await entry.loadSource()
    : readFileSync(entry.sourcePath, 'utf8')

  return compile(markdown, {
    format: getCompileFormat(entry),
    resolveArticle: (slug) => {
      const target = source.getEntry(
        entry.locale,
        slug.split('/').filter(Boolean),
      )
      if (!target || !published(target)) return null
      const { date } = target.frontmatter
      return {
        ...toReference(target),
        date:
          date instanceof Date
            ? date.toISOString()
            : typeof date === 'string'
              ? date
              : undefined,
      }
    },
    resolveCollection: (id) => {
      const path = id.split('/').filter(Boolean)
      if (!path.length) return null
      const index = source.getEntry(entry.locale, path)
      const overview = index && published(index) ? index : null
      const pages = source
        .getEntries(entry.locale)
        .filter(
          (page) =>
            page.slugSegments.length > path.length &&
            path.every(
              (part, position) => page.slugSegments[position] === part,
            ) &&
            published(page) &&
            !page.frontmatter.archived,
        )
      return {
        title: overview?.title ?? id,
        href: overview?.href,
        total: pages.length,
        label: entry.locale.startsWith('zh')
          ? `查看全部 ${pages.length} 篇`
          : undefined,
        items: pages
          .filter((page) => page.href !== entry.href)
          .map(toReference),
      }
    },
    // Client MDX islands such as CodeBlock cannot be invoked during compile.
    includeHtml: false,
    components: mergeDocsComponents(config.mdx.components),
  })
}
