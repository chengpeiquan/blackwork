import { type Element, type Root } from 'hast'
import { visit } from 'unist-util-visit'

const CODE_BLOCK_TITLE_PATTERN = /(?:^|\s)title=(?:"([^"]+)"|'([^']+)')/u
export const CODE_BLOCK_THEMES = {
  light: 'one-light',
  dark: 'dark-plus',
} as const

export const getCodeBlockTitle = (meta?: string) => {
  if (!meta) return ''

  const match = meta.match(CODE_BLOCK_TITLE_PATTERN)
  return match?.[1] ?? match?.[2] ?? ''
}

export const rehypeCodeBlockTitle = () => {
  return (tree: Root) => {
    visit(tree, 'element', (node: Element) => {
      if (node.tagName !== 'pre') return

      const [head] = node.children
      if (head?.type !== 'element' || head.tagName !== 'code') return

      const meta =
        head.data?.meta ??
        node.data?.meta ??
        head.properties?.metastring?.toString()
      const title = getCodeBlockTitle(meta)
      if (!title) return

      node.properties = {
        ...(node.properties ?? {}),
        'data-title': title,
      }
    })
  }
}
