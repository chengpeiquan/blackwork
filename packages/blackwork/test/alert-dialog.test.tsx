import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test, vi } from 'vitest'
import {
  AlertDialog,
  AlertDialogContent,
} from '../src/components/ui/alert-dialog'

vi.mock('@base-ui/react/alert-dialog', async (importOriginal) => {
  const { AlertDialog } =
    await importOriginal<typeof import('@base-ui/react/alert-dialog')>()
  return {
    AlertDialog: { ...AlertDialog, Portal: React.Fragment, Popup: 'div' },
  }
})

test('keeps the backdrop and popup in sync through the last exit frame', () => {
  const html = renderToStaticMarkup(
    <AlertDialog defaultOpen>
      <AlertDialogContent />
    </AlertDialog>,
  )

  for (const slot of ['alert-dialog-overlay', 'alert-dialog-content']) {
    const element = html
      .split('>')
      .find((tag) => tag.includes(`data-slot="${slot}"`))
    expect(element).toContain('duration-200')
    expect(element).toContain('fill-mode-both')
    expect(element).toContain('motion-safe:data-open:animate-in')
    expect(element).toContain('motion-safe:data-closed:animate-out')
    expect(element).toContain('motion-reduce:animate-none')
  }
})
