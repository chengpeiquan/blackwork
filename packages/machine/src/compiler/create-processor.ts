import { isObject, toArray } from '@bassist/utils'
import { Fragment, jsx as _jsx, jsxs as _jsxs } from 'react/jsx-runtime'
import rehypeReact, { type Options as RehypeReactOptions } from 'rehype-react'
import remarkRehype from 'remark-rehype'
import { unified } from 'unified'
import { defaultComponents } from '../runtime/default-components'
import { mergeComponents } from '../runtime/merge-components'
import type { ComponentMap, HeadingItem } from '../types'
import { createRemarkPlugins } from './remark-plugins'
import { createRehypePlugins } from './rehype-plugins'

const isHeadingItem = (value: unknown): value is HeadingItem => {
  return isObject(value) && typeof value.id === 'string' && value.id.length > 0
}

export const createHtmlProcessor = () => {
  return unified()
    .use(createRemarkPlugins())
    .use(remarkRehype)
    .use(createRehypePlugins())
}

export const createReactProcessor = (components: ComponentMap = {}) => {
  const jsx = _jsx as RehypeReactOptions['jsx']
  const jsxs = _jsxs as RehypeReactOptions['jsxs']

  const reactOptions = {
    Fragment,
    components: mergeComponents(
      defaultComponents,
      components,
    ) as RehypeReactOptions['components'],
    ignoreInvalidStyle: true,
    jsx,
    jsxs,
    passKeys: true,
    passNode: true,
    development: false,
  } satisfies RehypeReactOptions

  return unified()
    .use(createRemarkPlugins())
    .use(remarkRehype)
    .use(createRehypePlugins())
    .use(rehypeReact, reactOptions)
}

export const extractHeadings = (value: unknown): HeadingItem[] => {
  return toArray(value).filter(isHeadingItem)
}

export { createRemarkPlugins, createRehypePlugins }
