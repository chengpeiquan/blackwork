'use client'

import { Popover as Primitive } from '@base-ui/react/popover'
import { cn } from '@/utils'
import { splitAsChild, type AsChildProps } from '@/utils/as-child'

export const Popover = Primitive.Root
export const PopoverTitle = Primitive.Title
export const PopoverDescription = Primitive.Description
export const PopoverClose = Primitive.Close

export const PopoverTrigger = (
  props: Primitive.Trigger.Props & AsChildProps,
) => {
  return (
    <Primitive.Trigger data-slot="popover-trigger" {...splitAsChild(props)} />
  )
}

type PopoverContentProps = Primitive.Popup.Props &
  Pick<
    Primitive.Positioner.Props,
    'align' | 'alignOffset' | 'side' | 'sideOffset'
  >

export const PopoverContent = ({
  align = 'center',
  side = 'bottom',
  sideOffset = 4,
  alignOffset,
  className,
  ...props
}: PopoverContentProps) => {
  return (
    <Primitive.Portal>
      <Primitive.Positioner
        className="isolate z-50"
        {...{ align, side, sideOffset, alignOffset }}
      >
        <Primitive.Popup
          data-slot="popover-content"
          className={(state) =>
            cn(
              'w-64 max-w-(--available-width) rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none',
              typeof className === 'function' ? className(state) : className,
            )
          }
          {...props}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  )
}
