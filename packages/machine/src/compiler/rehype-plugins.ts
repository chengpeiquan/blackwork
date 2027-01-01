import rehypeShiki from '@shikijs/rehype'
import rehypeExtractToc from '@stefanprobst/rehype-extract-toc'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeExternalLink from 'rehype-external-links'
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import rehypeUnwrapImages from 'rehype-unwrap-images'
import { type PluggableList } from 'unified'
import {
  CODE_BLOCK_THEMES,
  getCodeBlockTitle,
  rehypeCodeBlockTitle,
} from './code-highlight'

export const createRehypePlugins = ({
  includeSanitize = true,
  includeStringify = true,
}: {
  includeSanitize?: boolean
  includeStringify?: boolean
} = {}): PluggableList => {
  const plugins: PluggableList = [
    [rehypeSlug, { prefix: '' }],
    [rehypeAutolinkHeadings],
    [rehypeExtractToc],
    [rehypeExternalLink],
    [rehypeUnwrapImages],
    [rehypeCodeBlockTitle],
    [
      rehypeShiki,
      {
        addLanguageClass: true,
        parseMetaString(meta: string) {
          const title = getCodeBlockTitle(meta)
          if (!title) return {}

          return {
            'data-title': title,
          }
        },
        themes: CODE_BLOCK_THEMES,
      },
    ],
  ]

  if (includeSanitize) {
    plugins.splice(5, 0, [
      rehypeSanitize,
      {
        clobberPrefix: '',
        tagNames: [
          ...(defaultSchema.tagNames ?? []),
          'video',
          'article-card',
          'article-collection',
          'article-row',
        ],
        attributes: {
          ...(defaultSchema.attributes ?? {}),
          'article-card': ['href', 'title', 'description', 'cover', 'date'],
          'article-row': ['href', 'title', 'description', 'cover'],
          'article-collection': ['href', 'title', 'label', 'total'],
          video: [
            'src',
            'poster',
            'controls',
            'preload',
            'className',
            'title',
            'style',
          ],
        },
      },
    ])
  }

  if (includeStringify) {
    plugins.push([rehypeStringify])
  }

  return plugins
}
