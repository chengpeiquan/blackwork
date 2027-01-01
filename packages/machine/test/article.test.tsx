import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test, vi } from 'vitest'
import { compile, type ArticleReference } from '../src'

const article = {
  href: 'https://blog.example/article/demo',
  title: 'One & two',
  date: '2021-02-18',
  description: '<script>demo</script>',
  cover: '/demo.jpg',
}

const Card = ({ title, cover, date }: ArticleReference) => (
  <aside data-cover={cover} data-date={date}>
    {title}
  </aside>
)

test.each(['markdown', 'mdx'] as const)(
  '%s renders article references and keeps examples literal',
  async (format) => {
    const resolveArticle = vi.fn(async () => article)
    const source =
      '## Read\n\n::article[demo]\n::article[demo]\n\n`::article[inline]`\n\n```text\n::article[fenced]\n```'
    const result = await compile(source, {
      format,
      resolveArticle,
      components: { 'article-card': Card },
    })
    expect(resolveArticle).toHaveBeenCalledTimes(1)
    expect(resolveArticle).toHaveBeenCalledWith('demo')
    expect(result.headings).toHaveLength(1)
    expect(
      renderToStaticMarkup(result.jsxElement).match(
        /<aside data-cover="\/demo.jpg" data-date="2021-02-18">One &amp; two<\/aside>/gu,
      ),
    ).toHaveLength(2)

    const feed = await compile('::article[demo]', { format, resolveArticle })
    expect(feed.html).toContain(`href="${article.href}"`)
    expect(feed.html).toMatch(/One &(?:amp|#x26); two/u)
    expect(feed.html).toMatch(/script(?:>|&gt;)demo/u)
    expect(feed.html).not.toMatch(/<script>|article-card|::article/u)
  },
)

test('missing and unsafe references do not produce links', async () => {
  const result = await compile('::article[missing]\n::article[unsafe]', {
    resolveArticle: vi
      .fn()
      .mockReturnValueOnce(null)
      .mockReturnValueOnce({ ...article, href: 'javascript:bad()' }),
  })
  expect(result.html).toContain('missing')
  expect(result.html).not.toContain('href=')
})
