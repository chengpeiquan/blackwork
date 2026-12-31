import { Paperclip } from 'lucide-react'
import type { ReactNode } from 'react'
import { Item, type ItemProps } from './item'

export interface AttachmentProps extends Omit<ItemProps, 'children'> {
  filename: string
  statusLabel?: ReactNode
}

/** Displays a file and its status. Supply upload and removal actions in your app. @see Item */
export const Attachment = ({
  filename,
  statusLabel,
  description,
  media,
  ...props
}: AttachmentProps) => {
  return (
    <Item
      data-slot="attachment"
      media={
        media ?? (
          <Paperclip
            aria-hidden="true"
            className="size-5 text-muted-foreground"
          />
        )
      }
      description={
        <>
          {description}
          <span role="status" className="block">
            {statusLabel}
          </span>
        </>
      }
      {...props}
    >
      {filename}
    </Item>
  )
}
