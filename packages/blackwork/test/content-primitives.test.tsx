import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { Attachment, Item, Kbd, Skeleton, Spinner } from '../src/rsc'
import { Popover, PopoverTrigger } from '../src/components/ui/popover'

test('renders file feedback and caller-provided actions', () => {
  const html = renderToStaticMarkup(
    <Attachment
      filename="notes.pdf"
      media={<span>PDF</span>}
      description="240 KB"
      statusLabel="Uploaded"
      actions={<button>Remove</button>}
    />,
  )
  for (const text of [
    'notes.pdf',
    'PDF',
    '240 KB',
    'role="status"',
    'Uploaded',
    '<button>Remove</button>',
  ])
    expect(html).toContain(text)
})

test('renders semantic shortcuts and hides decorative placeholders', () => {
  expect(
    renderToStaticMarkup(<Item actions={<Kbd>K</Kbd>}>Search</Item>),
  ).toContain('<kbd')
  expect(renderToStaticMarkup(<Skeleton />)).toContain('aria-hidden="true"')
  const html = renderToStaticMarkup(<Spinner aria-label="Searching" />)
  expect(html).toContain('aria-label="Searching"')
  expect(html).not.toContain('aria-hidden="true"')
})

test('composes a popover trigger onto a single native button', () => {
  const html = renderToStaticMarkup(
    <Popover>
      <PopoverTrigger asChild>
        <button>Filters</button>
      </PopoverTrigger>
    </Popover>,
  )
  expect(html.match(/<button/gu)).toHaveLength(1)
  expect(html).toContain('aria-expanded="false"')
})
