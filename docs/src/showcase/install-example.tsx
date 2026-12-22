import { CodeBlock } from '@blackwork/machine/runtime'
import { Button } from 'blackwork'
import { ArrowRight, Check, Copy } from 'lucide-react'
import Link from 'next/link'
import { type CSSProperties, useState } from 'react'
import { HOME_SHOWCASE_CODE } from './home-showcase-code'

export interface HighlightToken {
  content: string
  light: string
  dark: string
}

export const InstallExample = ({
  zh,
  prefix,
  codeTokens,
}: {
  zh: boolean
  prefix: string
  codeTokens: HighlightToken[][]
}) => {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const copyInstall = async () => {
    try {
      await navigator.clipboard.writeText('pnpm add blackwork')
      setCopied(true)
      setCopyError(false)
    } catch {
      setCopyError(true)
    }
  }
  return (
    <section className="grid gap-10 border-b border-border py-16 md:grid-cols-2 md:items-center lg:gap-20">
      <div>
        <p className="mb-4 text-xs font-medium tracking-widest text-muted-foreground uppercase">
          {zh ? '从一个组件开始' : 'Start with one component'}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {zh
            ? '熟悉的 API，\n自己的风格。'
            : 'Familiar APIs.\nA distinct point of view.'}
        </h2>
        <p className="mt-5 max-w-md text-base/7 text-muted-foreground">
          {zh
            ? '用 React 组合布局、主题和表单，再为需要强调的操作加上玻璃外观。组件负责交互细节，页面保留自己的内容与节奏。'
            : 'Compose layouts, themes, and forms with React. Add glass where controls need emphasis, with room for the content and rhythm of each site.'}
        </p>
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-border bg-muted/30 py-2 pr-2 pl-4">
          <code className="min-w-0 flex-1 text-sm">pnpm add blackwork</code>
          <Button
            size="icon"
            variant="ghost"
            title={zh ? '复制安装命令' : 'Copy install command'}
            aria-label={zh ? '复制安装命令' : 'Copy install command'}
            onClick={copyInstall}
          >
            {copied ? (
              <Check className="size-4" />
            ) : (
              <Copy className="size-4" />
            )}
          </Button>
        </div>
        <p role="status" className="mt-2 min-h-5 text-xs text-muted-foreground">
          {copyError
            ? zh
              ? '可选中上方命令手动复制。'
              : 'Select the command above to copy it manually.'
            : copied
              ? zh
                ? '安装命令已复制。'
                : 'Install command copied.'
              : zh
                ? '玻璃 API 为待发布预览，接入前请查看版本说明。'
                : 'Glass APIs are a prerelease preview. Check availability before installing.'}
        </p>
        <Button asChild variant="link" className="mt-3 px-0">
          <Link href={`${prefix}/guide/getting-started`}>
            {zh ? '阅读接入指南' : 'Read the getting started guide'}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
      <div className="min-w-0">
        <div className="[&_.not-prose]:my-0">
          <CodeBlock
            fileName="header.tsx"
            language="tsx"
            rawCode={HOME_SHOWCASE_CODE}
            copyLabel={zh ? '复制代码' : 'Copy code'}
            copiedLabel={zh ? '已复制' : 'Copied'}
            className="shiki"
          >
            <code className="language-tsx">
              {codeTokens.map((line, lineIndex) => (
                <span className="line" key={lineIndex}>
                  {line.map((token, tokenIndex) => (
                    <span
                      key={`${lineIndex}-${tokenIndex}`}
                      style={
                        {
                          color: token.light,
                          '--shiki-dark': token.dark,
                        } as CSSProperties
                      }
                    >
                      {token.content}
                    </span>
                  ))}
                  {lineIndex < codeTokens.length - 1 ? '\n' : null}
                </span>
              ))}
            </code>
          </CodeBlock>
        </div>
      </div>
    </section>
  )
}
