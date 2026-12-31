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
  description?: string
  cover?: string
}

export type ResolveArticle = (
  slug: string,
) => ArticleReference | null | Promise<ArticleReference | null>

export interface ArticleCollection {
  title: string
  href?: string
  total: number
  label?: string
  items: ArticleReference[]
}

export type ResolveCollection = (
  id: string,
) => ArticleCollection | null | Promise<ArticleCollection | null>

export interface CompileOptions {
  format?: 'markdown' | 'mdx'
  includeHtml?: boolean
  components?: ComponentMap
  resolveArticle?: ResolveArticle
  resolveCollection?: ResolveCollection
}

export interface CompileResult extends FrontmatterParseResult {
  excerpt: string
  headings: HeadingItem[]
  html: string
  jsxElement: React.ReactElement | null
}
