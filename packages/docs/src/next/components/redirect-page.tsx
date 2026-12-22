import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
  LayoutMain,
} from 'blackwork/rsc'
import { DefaultDocsLink } from '../../theme/components/link'

export const RedirectPage = ({ href }: { href: string }) => {
  return (
    <LayoutMain className="items-center justify-center py-20">
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <Empty data-docs-region="redirect" className="max-w-xl border-border/60">
        <EmptyHeader>
          <EmptyTitle>Redirecting to the canonical URL</EmptyTitle>
          <EmptyDescription>
            The requested path is an alias. You will be sent to the canonical
            page automatically.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild>
            <DefaultDocsLink href={href}>Continue now</DefaultDocsLink>
          </Button>
        </EmptyContent>
      </Empty>
    </LayoutMain>
  )
}
