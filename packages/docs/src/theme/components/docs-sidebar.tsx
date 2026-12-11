import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from 'blackwork'
import { buttonVariants } from 'blackwork/rsc'
import { Menu } from 'lucide-react'
import React from 'react'
import {
  type DocsResolvedSidebarItem,
  type DocsResolvedSidebarNode,
} from '../../navigation/resolve-sidebar'
import type { DocsThemeLinkComponent } from '../types'

const getSidebarLinkClassName = (isActive: boolean) =>
  [
    'block rounded-md py-1.5 pr-3 text-sm transition-colors',
    isActive
      ? 'bg-accent font-medium text-accent-foreground'
      : 'text-muted-foreground hover:text-foreground',
  ].join(' ')

const isRenderableSidebarItem = (item: DocsResolvedSidebarItem) =>
  item.isExternal || item.slugSegments.length > 0

export const getRenderableSidebarNodes = (
  nodes: DocsResolvedSidebarNode[],
): DocsResolvedSidebarNode[] =>
  nodes.flatMap<DocsResolvedSidebarNode>((node) => {
    if (node.type === 'group') {
      const items = node.items.filter(isRenderableSidebarItem)

      if (items.length === 0) {
        return []
      }

      return [
        {
          ...node,
          items,
        },
      ]
    }

    return isRenderableSidebarItem(node) ? [node] : []
  })

interface DocsSidebarNavProps {
  navigationLabel: string
  LinkComponent: DocsThemeLinkComponent
  nodes: DocsResolvedSidebarNode[]
}

export const DocsSidebarNav: React.FC<DocsSidebarNavProps> = ({
  LinkComponent,
  navigationLabel,
  nodes,
}) => (
  <nav aria-label={navigationLabel} className="flex flex-col gap-1">
    {nodes.map((node) =>
      node.type === 'group' ? (
        <div key={node.title} className="flex flex-col gap-1 pt-4 first:pt-0">
          <p className="px-3 text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground/80">
            {node.title}
          </p>

          {node.items.map((item) => (
            <LinkComponent
              key={item.href}
              href={item.href}
              aria-current={item.isActive ? 'page' : undefined}
              data-current-page={item.isActive ? 'true' : undefined}
              className={getSidebarLinkClassName(item.isActive)}
              style={{
                paddingLeft: `${0.75 + item.depth * 0.75}rem`,
              }}
            >
              {item.title}
            </LinkComponent>
          ))}
        </div>
      ) : (
        <LinkComponent
          key={node.href}
          href={node.href}
          aria-current={node.isActive ? 'page' : undefined}
          data-current-page={node.isActive ? 'true' : undefined}
          className={getSidebarLinkClassName(node.isActive)}
          style={{
            paddingLeft: `${0.75 + node.depth * 0.75}rem`,
          }}
        >
          {node.title}
        </LinkComponent>
      ),
    )}
  </nav>
)

interface MobileDocsSidebarProps extends DocsSidebarNavProps {
  currentTitle: string
  openLabel: string
  sectionsLabel: string
}

export const MobileDocsSidebar: React.FC<MobileDocsSidebarProps> = ({
  currentTitle,
  LinkComponent,
  navigationLabel,
  nodes,
  openLabel,
  sectionsLabel,
}) => {
  if (nodes.length === 0) {
    return null
  }

  return (
    <div className="lg:hidden">
      <Sheet>
        <SheetTrigger
          aria-label={openLabel}
          className={buttonVariants({
            variant: 'outline',
            className: 'h-auto w-full justify-start gap-3 rounded-lg px-4 py-3',
          })}
        >
          <Menu className="size-4 shrink-0" aria-hidden="true" />
          <span className="flex min-w-0 flex-1 flex-col items-start text-left">
            <span className="text-xs text-muted-foreground">
              {sectionsLabel}
            </span>
            <span className="truncate text-sm font-medium text-foreground">
              {currentTitle}
            </span>
          </span>
        </SheetTrigger>

        <SheetContent
          side="left"
          className="flex h-dvh flex-col gap-0 p-0 sm:max-w-sm"
        >
          <SheetHeader className="border-b border-border/60 px-6 pb-4 pt-[calc(env(safe-area-inset-top)+1.5rem)] text-left">
            <SheetTitle>{sectionsLabel}</SheetTitle>
          </SheetHeader>

          <div className="min-h-0 flex-1 overflow-auto px-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)] pt-4">
            <DocsSidebarNav
              LinkComponent={LinkComponent}
              navigationLabel={navigationLabel}
              nodes={nodes}
            />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
