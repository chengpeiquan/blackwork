import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/utils'

export interface ItemProps extends ComponentProps<'div'> {
  media?: ReactNode
  actions?: ReactNode
  description?: ReactNode
}

/** A presentation row with optional media and actions. For file status, see Attachment. */
export const Item = ({
  media,
  actions,
  description,
  children,
  className,
  ...props
}: ItemProps) => {
  return (
    <div
      data-slot="item"
      className={cn(
        'flex min-w-0 items-center gap-3 rounded-md border p-3',
        className,
      )}
      {...props}
    >
      {media !== null && media !== undefined && (
        <div data-slot="item-media" className="shrink-0">
          {media}
        </div>
      )}
      <div className="min-w-0 flex-1 text-sm font-medium wrap-break-word">
        {children}
        {description !== null && description !== undefined && (
          <div className="text-xs font-normal text-muted-foreground">
            {description}
          </div>
        )}
      </div>
      {actions !== null && actions !== undefined && (
        <div
          data-slot="item-actions"
          className="flex shrink-0 items-center gap-1"
        >
          {actions}
        </div>
      )}
    </div>
  )
}
