import type { ArticleCollection, ArticleReference } from '@blackwork/machine'
import { Card, CardDescription } from 'blackwork/rsc'
import { ArrowRight } from 'lucide-react'
import type { FC, PropsWithChildren } from 'react'

type CollectionProps = PropsWithChildren<Omit<ArticleCollection, 'items'>>

export const ArticleCollectionCard: FC<CollectionProps> = ({
  title,
  href,
  label,
  total,
  children,
}) => (
  <Card
    className="not-prose my-5 px-4 sm:px-5"
    data-docs-region="article-collection"
  >
    <div className="flex items-center justify-between gap-3 border-b py-3.5 sm:py-4">
      <strong className="min-w-0 text-base font-semibold wrap-anywhere sm:text-lg">
        {title}
      </strong>
      {href && (
        <a
          href={href}
          className="inline-flex shrink-0 items-center gap-1 rounded-sm text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:gap-2 sm:text-sm"
        >
          {label ?? `View all (${total})`}
          <ArrowRight aria-hidden="true" className="size-4" />
        </a>
      )}
    </div>
    <div className="[&>ul]:divide-y">{children}</div>
  </Card>
)

export const ArticleRow: FC<ArticleReference> = ({
  href,
  title,
  description,
  cover,
}) => (
  <a
    href={href}
    aria-label={title}
    className="group -mx-2 flex items-center gap-3 rounded-md px-2 py-3.5 transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring sm:gap-4 sm:py-4"
  >
    {cover && (
      <img
        alt=""
        src={cover}
        loading="lazy"
        className="aspect-5/4 w-1/4 max-w-24 shrink-0 rounded-md bg-muted object-cover"
      />
    )}
    <div className="min-w-0 flex-1 space-y-1 wrap-anywhere sm:space-y-1.5">
      <div className="line-clamp-2 text-sm/snug font-semibold sm:text-base">
        {title}
      </div>
      {description && (
        <CardDescription className="line-clamp-2 text-xs/relaxed sm:line-clamp-1 sm:text-sm">
          {description}
        </CardDescription>
      )}
    </div>
  </a>
)
