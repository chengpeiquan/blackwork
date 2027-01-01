import type React from 'react'

export type ComponentMap = Record<string, React.ElementType | undefined>

export interface FrontmatterParseResult {
  frontmatter: Record<string, unknown>
  body: string
}

export interface HeadingItem {
  depth?: number
  id: string
  value?: string
  children?: HeadingItem[]
}

export interface ArticleReference {
  href: string
  title: string
  date?: string
  description?: string
  cover?: string
}

export type ResolveArticle = (
  slug: string,
) => ArticleReference | null | Promise<ArticleReference | null>

export interface ArticleCollection {
  title: string
  href?: string
  /** Full count before excluding the current page and applying the display limit. */
  total: number
  label?: string
  /** Ordered candidates without the current page. The directive takes three by default. */
  items: ArticleReference[]
}

export type ResolveCollection = (
  id: string,
) => ArticleCollection | null | Promise<ArticleCollection | null>

export interface CompileOptions {
  /** Defaults to Markdown. MDX executes JavaScript; use trusted sources only. */
  format?: 'markdown' | 'mdx'
  /** Set false to skip static MDX rendering. Markdown still produces HTML. */
  includeHtml?: boolean
  components?: ComponentMap
  /** Resolves ::article[slug] once per slug per compile. Use absolute URLs for feeds. */
  resolveArticle?: ResolveArticle
  /** Resolves ::collection[id]. Return null or empty items to hide the collection. */
  resolveCollection?: ResolveCollection
}

export interface CompileResult extends FrontmatterParseResult {
  excerpt: string
  headings: HeadingItem[]
  html: string
  jsxElement: React.ReactElement | null
}
