import React from 'react'
import { DefaultContentLayout } from './content-layout'
import { DocsScrollToTop } from './docs-scroll-to-top'
import { DefaultDocsToc, MobileDocsToc } from './docs-toc'
import { DefaultDocsFooter } from './footer'
import { DefaultDocsHeader } from './header'
import { DefaultDocsLink } from './link'
import { getFooterDescription, getSiteTitle } from '../utils/shell-shared'
import {
  getEntryShellData,
  type EntryShellProps,
} from '../utils/entry-shell-data'

export type DefaultContentShellProps = EntryShellProps

export const DefaultContentShell: React.FC<DefaultContentShellProps> = ({
  children,
  config,
  entry,
  headings = [],
  source,
}) => {
  const {
    slots,
    normalizedConfig,
    pager,
    navigation,
    localeLinks,
    tocHeadings,
    tocLabels,
    themeLabels,
    socialLinks,
    homeHref,
    pagefindFilterEntries,
  } = getEntryShellData({ config, entry, source, headings }, false)
  const contentTocVisible = tocHeadings.length >= 2
  const ContentHeaderMeta = slots.contentHeaderMeta
  const HeaderActions = slots.headerActions
  const LinkComponent = slots.link ?? DefaultDocsLink
  const Footer = slots.footer ?? DefaultDocsFooter
  const contentToc = contentTocVisible ? (
    <DefaultDocsToc
      headings={tocHeadings}
      {...tocLabels}
      collapseDirection="right"
      collapseEnabled
      dock="fixed"
      className="xl:right-8"
    />
  ) : null
  const mobileToc = contentTocVisible ? (
    <MobileDocsToc headings={tocHeadings} minHeadings={2} {...tocLabels} />
  ) : null

  return (
    <>
      <DefaultDocsHeader
        appearance={normalizedConfig.theme.appearance}
        headerActions={
          HeaderActions ? (
            <HeaderActions
              homeHref={homeHref}
              localeLinks={localeLinks}
              navigation={navigation}
              siteDescription={normalizedConfig.site.description}
              siteTitle={getSiteTitle(normalizedConfig)}
            />
          ) : undefined
        }
        homeHref={homeHref}
        LinkComponent={LinkComponent}
        localeLinks={localeLinks}
        labels={themeLabels}
        navigation={navigation}
        socialLinks={socialLinks}
        siteDescription={normalizedConfig.site.description}
        siteTitle={getSiteTitle(normalizedConfig)}
      />

      <DocsScrollToTop
        label={themeLabels.scrollToTop}
        appearance={normalizedConfig.theme.appearance}
      />

      {mobileToc}
      {contentToc}

      <DefaultContentLayout
        footer={
          <nav
            data-docs-region="pager"
            aria-label={themeLabels.documentPager}
            className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-6 text-sm"
          >
            {pager.previous ? (
              <LinkComponent
                href={pager.previous.href}
                className="text-muted-foreground"
              >
                {themeLabels.previous}: {pager.previous.title}
              </LinkComponent>
            ) : (
              <span />
            )}

            {pager.next ? (
              <LinkComponent
                href={pager.next.href}
                className="text-muted-foreground"
              >
                {themeLabels.next}: {pager.next.title}
              </LinkComponent>
            ) : null}
          </nav>
        }
        headerMeta={
          ContentHeaderMeta ? <ContentHeaderMeta entry={entry} /> : undefined
        }
        pagefindFilterEntries={pagefindFilterEntries}
        contentTocVisible={contentTocVisible}
        title={entry.title}
      >
        {children}
      </DefaultContentLayout>

      <Footer
        description={getFooterDescription(normalizedConfig, entry)}
        homeHref={homeHref}
        LinkComponent={LinkComponent}
        navigation={navigation}
        siteTitle={getSiteTitle(normalizedConfig)}
      />
    </>
  )
}
