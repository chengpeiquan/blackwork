import { LoaderCircle } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/utils'

export const Spinner = ({
  className,
  ...props
}: ComponentProps<typeof LoaderCircle>) => {
  return (
    <LoaderCircle
      role="status"
      aria-label="Loading"
      data-slot="spinner"
      className={cn('size-4 motion-safe:animate-spin', className)}
      {...props}
    />
  )
}
