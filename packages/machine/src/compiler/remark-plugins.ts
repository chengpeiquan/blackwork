import remarkDirective from 'remark-directive'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import { type PluggableList } from 'unified'
import remarkHeadingId from '../plugins/remark-heading-id'
import remarkVideo from '../plugins/remark-video'

export const createRemarkPlugins = (): PluggableList => {
  return [
    [remarkParse],
    [remarkHeadingId],
    [remarkGfm],
    [remarkDirective],
    [remarkVideo],
  ]
}
