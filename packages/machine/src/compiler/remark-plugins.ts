import remarkDirective from 'remark-directive'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { type PluggableList } from 'unified'
import { remarkArticle } from '../plugins/remark-article'
import { remarkCollection } from '../plugins/remark-collection'
import type { CompileOptions } from '../types'
import remarkHeadingId from '../plugins/remark-heading-id'
import remarkVideo from '../plugins/remark-video'

export const createRemarkPlugins = ({
  resolveArticle,
  resolveCollection,
  components,
}: CompileOptions = {}): PluggableList => {
  const plugins: PluggableList = [
    [remarkParse],
    [remarkHeadingId],
    [remarkGfm],
    [remarkDirective],
    [remarkVideo],
  ]
  if (resolveArticle) {
    plugins.push([
      remarkArticle,
      resolveArticle,
      Boolean(components?.['article-card']),
    ])
  }
  if (resolveCollection) {
    plugins.push([
      remarkCollection,
      resolveCollection,
      Boolean(components?.['article-collection'] && components['article-row']),
    ])
  }
  return plugins
}
