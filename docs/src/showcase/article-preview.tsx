import { Badge, Button, FluidGlass, GlassMaterial } from 'blackwork'
import { ArrowRight, Bookmark } from 'lucide-react'
import Link from 'next/link'
import { useId } from 'react'

interface ArticlePreviewProps {
  zh: boolean
  prefix: string
  summary: boolean
  fontSize: number
  saved: boolean
  setSaved: (saved: boolean) => void
}

export const ArticlePreview = ({
  zh,
  prefix,
  summary,
  fontSize,
  saved,
  setSaved,
}: ArticlePreviewProps) => {
  const id = useId()
  const saveLabel = zh
    ? saved
      ? '已收藏'
      : '收藏文章'
    : saved
      ? 'Saved'
      : 'Save article'
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
      <div className="relative isolate overflow-hidden bg-neutral-950 text-white">
        <svg
          aria-hidden="true"
          viewBox="0 0 900 430"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full"
        >
          <defs>
            <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#0a0a0a" />
              <stop offset=".44" stopColor="#353535" />
              <stop offset=".53" stopColor="#c0c0bb" />
              <stop offset=".64" stopColor="#484846" />
              <stop offset="1" stopColor="#101010" />
            </linearGradient>
          </defs>
          <rect width="900" height="430" fill="#111" />
          <g transform="translate(600 240) rotate(-32)">
            {Array.from({ length: 16 }, (_, i) => (
              <ellipse
                key={i}
                cx={i * 8}
                cy={i * 3}
                rx={110 + i * 8}
                ry={180 - i * 3}
                fill="none"
                stroke={`url(#${id}-metal)`}
                strokeWidth="12"
              />
            ))}
          </g>
        </svg>
        <div className="relative flex min-h-80 flex-col justify-between p-6 sm:min-h-96 sm:p-8">
          <div className="dark relative flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3">
            <GlassMaterial material="regular" blur={3} />
            <span className="relative text-sm font-semibold tracking-widest">
              JOURNAL
            </span>
            <nav
              className="relative"
              aria-label={zh ? '站点示例导航' : 'Site example navigation'}
            >
              <FluidGlass
                surface={false}
                variant="subtle"
                className="flex flex-wrap gap-1"
              >
                {[
                  [zh ? '文章' : 'Articles', 'layouts'],
                  [zh ? '归档' : 'Archive', 'widgets'],
                  [zh ? '关于' : 'About', 'theme'],
                ].map(([label, slug], i) => (
                  <Link
                    key={slug}
                    href={`${prefix}/components/${slug}`}
                    data-fluid-glass-item
                    aria-current={i === 0 ? 'page' : undefined}
                    className="rounded-lg px-3 py-1.5 text-xs text-white/90"
                  >
                    {label}
                  </Link>
                ))}
              </FluidGlass>
            </nav>
          </div>
          <div className="relative mt-14 max-w-sm">
            <span className="text-xs tracking-widest text-white/60">
              FORM / 001
            </span>
            <p className="mt-3 text-5xl leading-none font-medium tracking-tight sm:text-6xl">
              Less noise.
              <br />
              More story.
            </p>
          </div>
        </div>
      </div>
      <div className="p-6 sm:p-8">
        <div className="mb-4 flex items-center gap-3">
          <Badge variant="secondary">{zh ? '设计手记' : 'Design notes'}</Badge>
          <span className="text-xs text-muted-foreground">
            {zh ? '排版 · 空间 · 材质' : 'Type · Space · Material'}
          </span>
        </div>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {zh ? '给内容一个安静的空间。' : 'Give the story room to breathe.'}
        </h2>
        {summary && (
          <p
            data-reading-summary
            className="mt-4 max-w-xl leading-relaxed text-muted-foreground"
            style={{ fontSize }}
          >
            {zh
              ? '用留白组织阅读节奏，用排版呈现内容层次。导航轻轻浮在画面上，必要的操作始终触手可及。'
              : 'Space sets the reading pace. Typography gives each idea its place. Navigation floats above the image, keeping useful actions close to the story.'}
          </p>
        )}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <Button variant="link" asChild className="h-auto px-0">
            <Link href={`${prefix}/components/layouts`}>
              {zh ? '查看布局组件' : 'Explore layouts'}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
          <Button
            variant="glass"
            aria-pressed={saved}
            onClick={() => setSaved(!saved)}
          >
            <Bookmark
              className="size-4"
              aria-hidden="true"
              fill={saved ? 'currentColor' : 'none'}
            />
            {saveLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}
