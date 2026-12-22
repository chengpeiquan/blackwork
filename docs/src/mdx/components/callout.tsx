import { Alert, AlertDescription, AlertTitle } from 'blackwork/rsc'
import type React from 'react'

export interface CalloutProps extends React.PropsWithChildren {
  title?: string
}

export const Callout = ({
  title = 'Blackwork Note',
  children,
}: CalloutProps) => {
  return (
    <Alert className="not-prose my-6 border-border/80 bg-muted/30">
      <AlertTitle className="text-sm tracking-[0.08em] text-balance uppercase">
        {title}
      </AlertTitle>
      <AlertDescription className="text-sm text-pretty text-muted-foreground">
        {children}
      </AlertDescription>
    </Alert>
  )
}
