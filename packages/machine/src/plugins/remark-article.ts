import type { ElementContent } from 'hast'
import type { Root } from 'mdast'
import { visit } from 'unist-util-visit'
import type { ArticleReference, ResolveArticle } from '../types'

export const cacheResolver = <Result>(resolve: (id: string) => Result) => {
  const results = new Map<string, Result>()
  return (id: string) => {
    const cached = results.get(id)
    if (cached !== undefined) return cached
    const value = resolve(id)
    results.set(id, value)
    return value
  }
}

export const isSafeUrl = (url: string) => {
  try {
    return ['http:', 'https:'].includes(
      new URL(url, 'https://example.org').protocol,
    )
  } catch {
    return false
  }
}

export const articleProperties = ({
  href,
  title,
  description,
  cover,
}: ArticleReference) => ({
  href,
  title,
  description,
  cover: cover && isSafeUrl(cover) ? cover : undefined,
})

const articleHtml = ({ href, title, description }: ArticleReference) => {
  const children: ElementContent[] = [
    {
      type: 'element',
      tagName: 'a',
      properties: { href },
      children: [{ type: 'text', value: title }],
    },
  ]
  if (description) {
    children.push(
      { type: 'element', tagName: 'br', properties: {}, children: [] },
      { type: 'text', value: description },
    )
  }
  return { hName: 'p', hChildren: children }
}

export const remarkArticle = (resolve: ResolveArticle, renderCard: boolean) => {
  return async (tree: Root) => {
    const pending: Promise<void>[] = []
    visit(tree, 'leafDirective', (node) => {
      if (node.name !== 'article' || node.children.length !== 1) return
      const [label] = node.children
      if (label.type !== 'text') return
      const slug = label.value.trim()
      if (!slug) return

      const apply = async () => {
        const article = await resolve(slug)
        if (!article?.title || !article.href || !isSafeUrl(article.href)) return
        node.data = renderCard
          ? {
              hName: 'article-card',
              hProperties: {
                ...articleProperties(article),
                date: article.date,
              },
              hChildren: [],
            }
          : articleHtml(article)
      }
      pending.push(apply())
    })
    await Promise.all(pending)
  }
}
