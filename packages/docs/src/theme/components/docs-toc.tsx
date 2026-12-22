'use client'

import {
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  cn,
  type ButtonProps,
} from 'blackwork'
import { TableOfContents } from 'lucide-react'
import React, { useState } from 'react'
import {
  useDocsTocState,
  type DocsTocHeading,
} from '../hooks/use-docs-toc-state'
import { DocsTocList } from './docs-toc-list'
import { getDocsFloatingActionStyle } from '../utils/floating-actions'

export type { DocsTocHeading } from '../hooks/use-docs-toc-state'
export { getTocAutoScrollTop } from './docs-toc-list'

export interface DefaultDocsTocProps {
  className?: string
  collapseDirection?: 'left' | 'right'
  collapseLabel?: string
  collapseEnabled?: boolean
  defaultCollapsed?: boolean
  dock?: 'fixed' | 'sticky'
  expandLabel?: string
  headings: DocsTocHeading[]
  minHeadings?: number
  title?: string
}

export interface MobileDocsTocProps {
  appearance?: React.ComponentProps<typeof SheetContent>['appearance']
  className?: string
  headings: DocsTocHeading[]
  minHeadings?: number
  openLabel?: string
  title?: string
  triggerVariant?: ButtonProps['variant']
}

const TOC_TITLE = 'On This Page'

export const DefaultDocsToc: React.FC<DefaultDocsTocProps> = ({
  className,
  collapseDirection = 'left',
  collapseLabel = 'Collapse outline',
  collapseEnabled = false,
  defaultCollapsed = false,
  dock = 'sticky',
  expandLabel = 'Expand outline',
  headings,
  minHeadings = 1,
  title = TOC_TITLE,
}) => {
  const tocState = useDocsTocState(headings)
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  const toggleLabel = collapsed ? expandLabel : collapseLabel
  const togglePositionClassName =
    collapseDirection === 'right' ? 'right-0' : 'left-0'
  const titlePaddingClassName = collapseEnabled
    ? collapseDirection === 'right'
      ? 'pr-10'
      : 'pl-10'
    : undefined

  if (headings.length < minHeadings) {
    return null
  }

  return (
    <aside
      data-docs-region="toc"
      data-docs-toc-collapsible={collapseEnabled ? 'true' : undefined}
      data-docs-toc-collapsed={collapseEnabled ? String(collapsed) : undefined}
      className={cn(
        'hidden w-64 xl:block',
        dock === 'sticky'
          ? 'shrink-0 xl:sticky xl:top-24 xl:self-start'
          : 'xl:fixed xl:top-24',
        className,
      )}
    >
      <nav
        aria-label={title}
        className={cn(
          'relative flex w-64 flex-col text-sm',
          collapseDirection === 'right' ? 'ml-auto' : undefined,
        )}
      >
        <div
          inert={collapseEnabled && collapsed ? true : undefined}
          aria-hidden={collapseEnabled && collapsed ? true : undefined}
          className={cn(
            'flex w-64 flex-col gap-3 overflow-hidden transition-opacity duration-200 ease-out motion-reduce:transition-none',
            collapseEnabled && collapsed
              ? 'pointer-events-none opacity-0'
              : 'opacity-100',
          )}
        >
          <p
            className={cn('font-medium text-foreground', titlePaddingClassName)}
          >
            {title}
          </p>

          <DocsTocList
            {...tocState}
            headings={headings}
            listClassName="max-h-[calc(100dvh-8rem)]"
          />
        </div>

        {collapseEnabled ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            data-docs-toc-toggle="true"
            aria-controls={tocState.listId}
            aria-label={toggleLabel}
            aria-expanded={!collapsed}
            title={toggleLabel}
            className={cn(
              togglePositionClassName,
              'absolute top-0 z-10 shrink-0 text-muted-foreground transition-opacity duration-200 ease-out hover:text-foreground hover:opacity-100 motion-reduce:transition-none',
              collapsed ? 'opacity-100' : 'opacity-60',
            )}
            onClick={() => {
              setCollapsed((current) => !current)
            }}
          >
            <TableOfContents className="size-4" aria-hidden="true" />
            <span className="sr-only">{toggleLabel}</span>
          </Button>
        ) : null}
      </nav>
    </aside>
  )
}

export const MobileDocsToc: React.FC<MobileDocsTocProps> = ({
  appearance = 'default',
  className,
  headings,
  minHeadings = 1,
  openLabel = 'Open outline',
  title = TOC_TITLE,
  triggerVariant = 'outline',
}) => {
  const tocState = useDocsTocState(headings)
  const [open, setOpen] = useState(false)

  if (headings.length < minHeadings) {
    return null
  }

  return (
    <div className={cn('xl:hidden', className)}>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            title={openLabel}
            aria-label={openLabel}
            data-docs-toc-mobile-trigger="true"
            variant={triggerVariant}
            size="icon"
            className={cn('fixed', triggerVariant === 'outline' && 'shadow-sm')}
            style={getDocsFloatingActionStyle(1)}
          >
            <TableOfContents className="size-4" aria-hidden="true" />
            <span className="sr-only">{openLabel}</span>
          </Button>
        </SheetTrigger>

        <SheetContent
          side="right"
          appearance={appearance}
          className="flex h-dvh flex-col gap-0 p-0 sm:max-w-sm"
        >
          <SheetHeader className="border-b border-border/60 px-6 pt-[calc(env(safe-area-inset-top)+1.5rem)] pb-4 text-left">
            <SheetTitle>{title}</SheetTitle>
          </SheetHeader>

          <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-6 pt-4 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
            <DocsTocList
              {...tocState}
              headings={headings}
              listClassName="min-h-0 flex-1"
              wrapperClassName="min-h-0 flex-1"
              onSelect={() => {
                setOpen(false)
              }}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
