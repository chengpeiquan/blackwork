import type { Element } from 'hast'
import type { Root, RootContent } from 'mdast'
import { visit } from 'unist-util-visit'
import type { ArticleReference, ResolveCollection } from '../types'
import { articleProperties, isSafeUrl } from './remark-article'

const parseLimit = (value?: string | null) => {
  const limit = Number(value)
  return Number.isSafeInteger(limit) && limit > 0 ? limit : 3
}

const link = (href: string, title: string): Element => ({
  type: 'element',
  tagName: 'a',
  properties: { href },
  children: [{ type: 'text', value: title }],
})

const collectionList = (
  items: ArticleReference[],
  cards: boolean,
): Element => ({
  type: 'element',
  tagName: 'ul',
  properties: {},
  children: items.map((item) => ({
    type: 'element',
    tagName: 'li',
    properties: {},
    children: [
      cards
        ? {
            type: 'element',
            tagName: 'article-row',
            properties: articleProperties(item),
            children: [],
          }
        : link(item.href, item.title),
    ],
  })),
})

export const remarkCollection = (
  resolve: ResolveCollection,
  cards: boolean,
) => {
  return async (tree: Root) => {
    const pending: Promise<void>[] = []
    const hidden = new Set<RootContent>()
    visit(tree, 'leafDirective', (node) => {
      if (node.name !== 'collection') return
      const [child] = node.children
      const id =
        child?.type === 'text' && node.children.length === 1
          ? child.value.trim()
          : ''
      const apply = async () => {
        const collection = id && (await resolve(id))
        if (!collection) {
          hidden.add(node)
          return
        }
        const items = collection.items
          .filter((item) => item.title && item.href && isSafeUrl(item.href))
          .slice(0, parseLimit(node.attributes?.limit))
        if (!items.length) {
          hidden.add(node)
          return
        }
        const { title, total, label = `View all (${total})` } = collection
        const href =
          collection.href && isSafeUrl(collection.href)
            ? collection.href
            : undefined
        const list = collectionList(items, cards)
        node.data = cards
          ? {
              hName: 'article-collection',
              hProperties: { href, title, label, total },
              hChildren: [list],
            }
          : {
              hName: 'div',
              hChildren: [
                {
                  type: 'element',
                  tagName: 'strong',
                  properties: {},
                  children: [{ type: 'text', value: title }],
                },
                list,
                ...(href ? [link(href, label)] : []),
              ],
            }
      }
      pending.push(apply())
    })
    await Promise.all(pending)
    if (!hidden.size) return
    visit(tree, 'leafDirective', (node, index, parent) => {
      if (parent && index !== undefined && hidden.has(node)) {
        parent.children.splice(index, 1)
        return index
      }
    })
  }
}
