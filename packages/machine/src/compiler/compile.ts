import React from 'react'
import { parseFrontmatter } from '../frontmatter'
import { cacheResolver } from '../plugins/remark-article'
import { compileMdxSource } from './compile-mdx'
import {
  createHtmlProcessor,
  createReactProcessor,
  extractHeadings,
} from './create-processor'
import type { CompileOptions, CompileResult } from '../types'

const createExcerpt = (body: string) => {
  const [excerpt = ''] = body
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  return excerpt
}

export const compile = async (
  source: string,
  options: CompileOptions = {},
): Promise<CompileResult> => {
  const resolvers = {
    resolveArticle:
      options.resolveArticle && cacheResolver(options.resolveArticle),
    resolveCollection:
      options.resolveCollection && cacheResolver(options.resolveCollection),
  }
  if (options.format === 'mdx') {
    return compileMdxSource(source, { ...options, ...resolvers })
  }

  const { frontmatter, body } = parseFrontmatter(source)
  const htmlFile = await createHtmlProcessor(resolvers).process(body)
  const reactFile = await createReactProcessor({
    ...options,
    ...resolvers,
  }).process(body)

  return {
    frontmatter,
    body,
    excerpt: createExcerpt(body),
    headings: extractHeadings(htmlFile.data?.toc),
    html: String(htmlFile),
    jsxElement: React.isValidElement(reactFile.result)
      ? reactFile.result
      : null,
  }
}
