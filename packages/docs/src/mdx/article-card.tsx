import type { ArticleReference } from '@blackwork/machine'
import { Card, CardDescription } from 'blackwork/rsc'
import { ArrowRight } from 'lucide-react'
import type { FC } from 'react'

export const ArticleCard: FC<ArticleReference> = ({
  href,
  title,
  description,
  cover,
}) => (
  <a
    href={href}
    aria-label={title}
    className="not-prose group my-5 block rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
    data-docs-region="article-card"
  >
    <Card className="flex items-center gap-3 p-3 transition-colors group-hover:border-foreground/40 group-hover:bg-muted/40 sm:gap-5 sm:p-4">
      {cover && (
        <img
          alt=""
          src={cover}
          loading="lazy"
          className="aspect-5/4 w-1/4 max-w-40 shrink-0 rounded-md bg-muted object-cover"
        />
      )}
      <div className="min-w-0 flex-1 space-y-1.5 wrap-anywhere sm:space-y-2">
        <div className="text-sm/snug font-semibold sm:text-lg">{title}</div>
        {description && (
          <CardDescription className="line-clamp-2 text-xs/relaxed sm:text-sm">
            {description}
          </CardDescription>
        )}
      </div>
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground group-hover:text-foreground sm:size-5"
      />
    </Card>
  </a>
)
