import type { ComponentProps } from 'react'
import { cn } from '@/utils'

export const Kbd = ({ className, ...props }: ComponentProps<'kbd'>) => {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        'inline-flex h-5 items-center rounded-sm border bg-muted px-1.5 font-mono text-xs text-muted-foreground',
        className,
      )}
      {...props}
    />
  )
}
