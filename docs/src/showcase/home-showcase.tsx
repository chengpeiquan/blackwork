'use client'

import { Button, Label, Switch } from 'blackwork'
import { ArrowRight, ArrowUpRight, SlidersHorizontal } from 'lucide-react'
import Link from 'next/link'
import { useId, useState } from 'react'
import { ArticlePreview } from './article-preview'
import { CollectionSettings } from './collection-settings'
import { InstallExample, type HighlightToken } from './install-example'

const GettingStartedLinks = ({
  zh,
  prefix,
}: {
  zh: boolean
  prefix: string
}) => (
  <nav
    aria-label={zh ? '开始构建' : 'Start building'}
    className="grid gap-8 py-12 sm:grid-cols-3"
  >
    {[
      [
        'layouts',
        zh ? '搭建页面' : 'Compose a page',
        zh
          ? '页头、正文、侧栏与页脚，共用一套布局节奏。'
          : 'Headers, content, sidebars, and footers with consistent spacing.',
      ],
      [
        'form',
        zh ? '连接交互' : 'Connect interactions',
        zh
          ? '从输入和校验到提交，通过 TanStack Form 管理表单。'
          : 'Connect fields, validation, and submission with TanStack Form.',
      ],
      [
        'theme',
        zh ? '调整外观' : 'Set the appearance',
        zh
          ? '语义化颜色、深浅主题与可选玻璃材质。'
          : 'Semantic colors, light and dark themes, and optional glass materials.',
      ],
    ].map(([slug, title, description]) => (
      <Link
        key={slug}
        href={`${prefix}/components/${slug}`}
        className="group block"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-semibold">{title}</h2>
          <ArrowUpRight
            className="size-4 text-muted-foreground group-hover:text-foreground"
            aria-hidden="true"
          />
        </div>
        <p className="mt-3 text-sm/6 text-muted-foreground">{description}</p>
      </Link>
    ))}
  </nav>
)

export const HomeShowcase = ({
  locale,
  codeTokens,
}: {
  locale: string
  codeTokens: HighlightToken[][]
}) => {
  const zh = locale.startsWith('zh')
  const prefix = zh ? '/zh' : ''
  const id = useId()
  const [saved, setSaved] = useState(false)
  const [fontSize, setFontSize] = useState(16)
  const [summary, setSummary] = useState(true)
  return (
    <div className="w-full text-left" data-home-showcase>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <p className="text-sm font-medium">
          {zh
            ? '组件组合，真实交互。'
            : 'Composed components. Working interactions.'}
        </p>
        <span className="text-xs text-muted-foreground">
          {zh
            ? '内容站点示例 · 可直接操作'
            : 'Content site example · Try the controls'}
        </span>
      </div>
      <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <ArticlePreview
          zh={zh}
          prefix={prefix}
          fontSize={fontSize}
          summary={summary}
          saved={saved}
          setSaved={setSaved}
        />
        <div className="flex min-w-0 flex-col gap-6">
          <section
            className="rounded-2xl border border-border bg-card p-6"
            aria-labelledby={`${id}-reading`}
          >
            <div className="mb-6 flex items-center gap-2">
              <SlidersHorizontal
                className="size-4 text-muted-foreground"
                aria-hidden="true"
              />
              <h2 id={`${id}-reading`} className="text-base font-semibold">
                {zh ? '阅读偏好' : 'Reading preferences'}
              </h2>
            </div>
            <p id={`${id}-size`} className="mb-3 text-sm">
              {zh ? '字号' : 'Text size'}
            </p>
            <div
              role="group"
              aria-labelledby={`${id}-size`}
              className="grid grid-cols-3 gap-2"
            >
              {[14, 16, 18].map((value, i) => (
                <Button
                  key={value}
                  size="sm"
                  variant={fontSize === value ? 'glass-primary' : 'glass'}
                  aria-pressed={fontSize === value}
                  onClick={() => setFontSize(value)}
                >
                  {zh
                    ? ['小', '标准', '大'][i]
                    : ['Small', 'Default', 'Large'][i]}
                </Button>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-5">
              <Label htmlFor={`${id}-summary`}>
                {zh ? '显示文章摘要' : 'Show summary'}
              </Label>
              <Switch
                id={`${id}-summary`}
                checked={summary}
                onCheckedChange={setSummary}
              />
            </div>
            <p className="mt-4 text-xs/relaxed text-muted-foreground">
              {zh
                ? '调整后，文章预览会即时变化。'
                : 'Changes apply to the article preview.'}
            </p>
          </section>
          <CollectionSettings zh={zh} saved={saved} />
          <Link
            href={`${prefix}/components/glass`}
            className="flex items-center justify-between gap-4 rounded-2xl border border-border p-5 text-sm transition-colors hover:bg-accent"
          >
            <span>
              <span className="block font-medium">
                {zh ? '液态玻璃' : 'Liquid glass'}
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                {zh
                  ? '透光材质，连续高光。'
                  : 'Translucent surfaces. Fluid highlights.'}
              </span>
            </span>
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <InstallExample zh={zh} prefix={prefix} codeTokens={codeTokens} />
      <GettingStartedLinks zh={zh} prefix={prefix} />
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
        <span>Blackwork · React UI</span>
        <a
          href="https://github.com/chengpeiquan/blackwork"
          target="_blank"
          rel="noreferrer"
          className="hover:text-foreground"
        >
          {zh
            ? '开源于 GitHub · MIT 许可'
            : 'Open source on GitHub · MIT license'}
        </a>
      </footer>
    </div>
  )
}
