import { isObject, toArray } from '@bassist/utils'
import { Fragment, jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime'
import rehypeReact, { type Options as RehypeReactOptions } from 'rehype-react'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { defaultComponents } from '../runtime/default-components'
import { mergeComponents } from '../runtime/merge-components'
import type { CompileOptions, HeadingItem } from '../types'
import { createRemarkPlugins } from './remark-plugins'
import { createRehypePlugins } from './rehype-plugins'

const isHeadingItem = (value: unknown): value is HeadingItem => {
  return isObject(value) && typeof value.id === 'string' && value.id.length > 0
}

export const createHtmlProcessor = (
  resolvers: Pick<CompileOptions, 'resolveArticle' | 'resolveCollection'>,
) => {
  return unified()
    .use(createRemarkPlugins(resolvers))
    .use(remarkRehype)
    .use(createRehypePlugins())
}

export const createReactProcessor = (options: CompileOptions) => {
  const jsx = _jsx as RehypeReactOptions['jsx']
  const jsxs = _jsxs as RehypeReactOptions['jsxs']

  const reactOptions = {
    Fragment,
    components: mergeComponents(
      defaultComponents,
      options.components,
    ) as RehypeReactOptions['components'],
    ignoreInvalidStyle: true,
    jsx,
    jsxs,
    passKeys: true,
    passNode: true,
    development: false,
  } satisfies RehypeReactOptions

  return unified()
    .use(createRemarkPlugins(options))
    .use(remarkRehype)
    .use(createRehypePlugins())
    .use(rehypeReact, reactOptions)
}

export const extractHeadings = (value: unknown): HeadingItem[] => {
  return toArray(value).filter(isHeadingItem)
}

export { createRemarkPlugins, createRehypePlugins }
