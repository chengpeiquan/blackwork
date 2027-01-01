import type { ArticleReference } from '@blackwork/machine'
import { ArrowRight } from 'lucide-react'
import type { FC } from 'react'

const publicationDay = (date?: string) => {
  const match = date?.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:[T ]|$)/u)
  if (!match) return undefined
  const [, year, month, day] = match
  const iso = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
  const parsed = new Date(iso)
  return Number.isFinite(parsed.getTime()) &&
    parsed.toISOString().startsWith(iso)
    ? iso
    : undefined
}

export const ArticleCard: FC<ArticleReference> = ({
  href,
  title,
  date,
  cover,
}) => {
  const day = publicationDay(date)
  return (
    <a
      href={href}
      aria-label={title}
      className="not-prose group my-4 flex w-fit max-w-[min(100%,32.5rem)] items-start gap-3 border-s-2 border-foreground/30 py-0.5 ps-3 transition-colors hover:border-foreground/70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:gap-3.5 sm:ps-3.5"
      data-docs-region="article-card"
    >
      {cover && (
        <img
          alt=""
          src={cover}
          loading="lazy"
          className="aspect-5/4 w-15 shrink-0 rounded-md bg-muted object-cover opacity-90 group-hover:opacity-100 sm:w-[65px]"
        />
      )}
      <span className="min-w-0 self-start">
        <span className="block text-base/6 font-semibold text-balance wrap-anywhere text-foreground group-hover:underline group-hover:underline-offset-4">
          {title}
          {'\u00a0'}
          <ArrowRight
            aria-hidden="true"
            className="inline-block size-4 align-[-2px] text-muted-foreground group-hover:text-foreground"
          />
        </span>
        {day && (
          <time
            dateTime={day}
            className="mt-0.5 block text-[13px]/[18px] text-muted-foreground"
          >
            {day.replaceAll('-', '.')}
          </time>
        )}
      </span>
    </a>
  )
}
