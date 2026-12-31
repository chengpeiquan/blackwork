import { expect, test, vi } from 'vitest'
import { compile } from '../src'

const items = Array.from({ length: 5 }, (_, index) => ({
  href: `https://blog.example/${index}`,
  title: `Post ${index}`,
}))

test.each(['markdown', 'mdx'] as const)(
  '%s limits collections and emits portable HTML',
  async (format) => {
    const resolveCollection = vi.fn(async () => ({
      title: 'Blog',
      href: 'https://blog.example/',
      total: 5,
      items,
    }))
    const { html } = await compile(
      '::collection[blog]\n::collection[blog]{limit=5}\n::collection[blog]{limit=0}\n\n`::collection[example]`',
      { format, resolveCollection },
    )
    expect(resolveCollection).toHaveBeenCalledTimes(1)
    expect(resolveCollection).toHaveBeenCalledWith('blog')
    expect(html.match(/<li>/gu)).toHaveLength(11)
    expect(html.match(/Post 4/gu)).toHaveLength(1)
    expect(html).toContain('View all (5)')
    expect(html).toContain('href="https://blog.example/"')
    expect(html).toContain('::collection[example]')
    expect(html).not.toContain('article-collection')
  },
)

test('empty, missing and unsafe collections leave no container', async () => {
  const resolveCollection = vi
    .fn()
    .mockReturnValueOnce(null)
    .mockReturnValueOnce({ title: 'Empty', total: 0, items: [] })
    .mockReturnValueOnce({
      title: 'Unsafe',
      total: 1,
      items: [{ title: 'Bad', href: 'javascript:bad()' }],
    })
  const { html } = await compile(
    '::collection[missing]\n::collection[empty]\n::collection[unsafe]\nEnd',
    { resolveCollection },
  )
  expect(html).toBe('<p>End</p>')
})
