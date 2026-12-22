'use client'

import {
  ExternalLink,
  Heading,
  LanguageToggle,
  Paragraph,
  QuickSearchDialog,
  QuickSearchEmpty,
  QuickSearchInput,
  QuickSearchItem,
  QuickSearchList,
  QuickSearchTrigger,
  ScrollToTop,
  SearchInput,
  SocialLinks,
} from 'blackwork'
import { useState } from 'react'
import { Example } from '../components/example'

export {
  WidgetLanguagePropsTable,
  WidgetSocialPropsTable,
  WidgetScrollPropsTable,
  WidgetSearchPropsTable,
  WidgetTypographyPropsTable,
} from './widget-props-tables'

const languageCode = `import { LanguageToggle } from 'blackwork'

export const Example = () => {
  return (
    <LanguageToggle
      title="Change language"
      ariaLabel="Change language"
      defaultValue="en"
      options={[
        { value: 'en', label: 'English' },
        { value: 'zh', label: '简体中文' },
      ]}
    />
  )
}`

const searchCode = `import { SearchInput } from 'blackwork'

export const Example = () => {
  return <SearchInput placeholder="Search posts..." />
}`

const socialCode = `import { SocialLinks } from 'blackwork'

export const Example = () => {
  return (
    <SocialLinks
      items={[
        { type: 'github', link: 'https://github.com/chengpeiquan/blackwork' },
        { type: 'x', link: 'https://x.com/chengpeiquan' },
        { type: 'rss', link: '/rss.xml' },
      ]}
    />
  )
}`

const scrollCode = `import { ScrollToTop } from 'blackwork'

export const Example = () => {
  return <ScrollToTop title="Back to top" ariaLabel="Back to top" />
}`

const typographyCode = `import { Heading, Paragraph } from 'blackwork'

export const Example = () => {
  return (
    <>
      <Heading level={2}>Section title</Heading>
      <Paragraph>Body copy for a content page.</Paragraph>
    </>
  )
}`

const externalCode = `import { ExternalLink } from 'blackwork'

export const Example = () => {
  return (
    <ExternalLink href="https://ui.chengpeiquan.com">
      Blackwork docs
    </ExternalLink>
  )
}`

const quickSearchCode = `import {
  QuickSearchDialog,
  QuickSearchEmpty,
  QuickSearchInput,
  QuickSearchItem,
  QuickSearchList,
  QuickSearchTrigger,
  useQuickSearchState,
} from 'blackwork'

export const Example = () => {
  const { open, setOpen } = useQuickSearchState()

  return (
    <>
      <QuickSearchTrigger
        label="Search docs..."
        shortLabel="Search"
        onClick={() => setOpen(true)}
      />
      <QuickSearchDialog open={open} onOpenChange={setOpen}>
        <QuickSearchInput placeholder="Search docs..." />
        <QuickSearchList>
          <QuickSearchItem>Getting started</QuickSearchItem>
          <QuickSearchEmpty>No matching pages.</QuickSearchEmpty>
        </QuickSearchList>
      </QuickSearchDialog>
    </>
  )
}`

export const WidgetLanguageExample = () => (
  <Example title="Language toggle" titleZh="语言切换" code={languageCode}>
    <LanguageToggle
      title="Change language"
      ariaLabel="Change language"
      defaultValue="en"
      options={[
        { value: 'en', label: 'English' },
        { value: 'zh', label: '简体中文' },
      ]}
    />
  </Example>
)

export const WidgetSearchExample = () => (
  <Example title="Search input" titleZh="搜索框" code={searchCode}>
    <SearchInput placeholder="Search posts..." />
  </Example>
)

export const WidgetSocialExample = () => (
  <Example title="Social links" titleZh="社交链接" code={socialCode}>
    <SocialLinks
      items={[
        { type: 'github', link: 'https://github.com/chengpeiquan/blackwork' },
        { type: 'x', link: 'https://x.com/chengpeiquan' },
        { type: 'rss', link: '/rss.xml' },
      ]}
    />
  </Example>
)

export const WidgetScrollExample = () => (
  <Example title="Scroll to top" titleZh="回到顶部" code={scrollCode}>
    <ScrollToTop
      className="relative right-auto bottom-auto"
      title="Back to top"
      ariaLabel="Back to top"
    />
  </Example>
)

export const WidgetTypographyExample = () => (
  <Example
    title="Typography"
    titleZh="排版"
    className="w-full max-w-xl flex-col items-start"
    code={typographyCode}
  >
    <Heading level={2}>Section title</Heading>
    <Paragraph>Body copy for a content page.</Paragraph>
  </Example>
)

export const WidgetExternalExample = () => (
  <Example title="External link" titleZh="外部链接" code={externalCode}>
    <ExternalLink href="https://ui.chengpeiquan.com">
      Blackwork docs
    </ExternalLink>
  </Example>
)

export const WidgetQuickSearchExample = () => {
  const [open, setOpen] = useState(false)

  return (
    <Example title="Quick search" titleZh="快速搜索" code={quickSearchCode}>
      <QuickSearchTrigger
        label="Search docs..."
        shortLabel="Search"
        onClick={() => setOpen(true)}
      />
      <QuickSearchDialog open={open} onOpenChange={setOpen} ariaLabel="Search">
        <QuickSearchInput placeholder="Search docs..." />
        <QuickSearchList>
          <QuickSearchItem>Getting started</QuickSearchItem>
          <QuickSearchEmpty>Type to filter results.</QuickSearchEmpty>
        </QuickSearchList>
      </QuickSearchDialog>
    </Example>
  )
}
