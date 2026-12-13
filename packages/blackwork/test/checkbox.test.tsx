import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { Checkbox } from '../src/components/ui/checkbox'

test('styles the disabled state exposed by Base UI', () => {
  const html = renderToStaticMarkup(<Checkbox disabled />)

  expect(html).toContain('data-disabled=""')
  expect(html).toContain('data-disabled:cursor-not-allowed')
  expect(html).toContain('data-disabled:opacity-50')
})
