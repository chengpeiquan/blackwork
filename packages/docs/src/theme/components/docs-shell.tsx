import React from 'react'
import { DocsRailScroll } from './docs-rail-scroll'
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
import {
  DocsSidebarNav,
  MobileDocsSidebar,
  getRenderableSidebarNodes,
} from './docs-sidebar'

export type DefaultDocsShellProps = EntryShellProps

export const DefaultDocsShell: React.FC<DefaultDocsShellProps> = ({
  children,
  config,
  entry,
  headings = [],
  source,
}) => {
  const {
    slots,
    normalizedConfig,
    resolvedSidebar,
    pager,
    navigation,
    localeLinks,
    tocHeadings,
    tocLabels,
    themeLabels,
    socialLinks,
    homeHref,
    pagefindFilterEntries,
  } = getEntryShellData({ config, entry, source, headings }, true)
  const renderableSidebarNodes = getRenderableSidebarNodes(resolvedSidebar)
  const HeaderActions = slots.headerActions
  const LinkComponent = slots.link ?? DefaultDocsLink
  const Footer = slots.footer ?? DefaultDocsFooter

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

      <MobileDocsToc headings={tocHeadings} {...tocLabels} />

      <main
        data-docs-region="docs-shell"
        className="mx-auto flex w-full max-w-screen-2xl flex-col gap-6 px-6 py-8 sm:gap-8 sm:px-8 lg:flex-row lg:gap-14 xl:gap-20 xl:px-10 2xl:gap-24 2xl:px-12"
      >
        <MobileDocsSidebar
          currentTitle={entry.title}
          LinkComponent={LinkComponent}
          navigationLabel={themeLabels.documentationPages}
          nodes={renderableSidebarNodes}
          openLabel={themeLabels.openSectionNavigation}
          sectionsLabel={themeLabels.sections}
        />

        <aside
          data-docs-region="sidebar"
          className="hidden w-full shrink-0 lg:sticky lg:top-24 lg:block lg:w-72 lg:self-start"
        >
          <DocsRailScroll>
            <DocsSidebarNav
              LinkComponent={LinkComponent}
              navigationLabel={themeLabels.documentationPages}
              nodes={renderableSidebarNodes}
            />
          </DocsRailScroll>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-10">
          <div
            data-docs-region="article-content"
            data-pagefind-body=""
            className="flex flex-col gap-10"
          >
            <div hidden>
              {pagefindFilterEntries.map((filter) => (
                <span key={filter} data-pagefind-filter={filter} />
              ))}
            </div>

            <header
              data-docs-region="article-header"
              className="flex flex-col gap-3 border-b border-border/60 pb-6"
            >
              <h1 className="text-2xl/snug font-semibold tracking-tight text-balance wrap-anywhere text-foreground sm:text-3xl">
                {entry.title}
              </h1>

              {entry.description ? (
                <p className="max-w-3xl text-pretty text-muted-foreground">
                  {entry.description}
                </p>
              ) : null}
            </header>

            <article
              data-docs-region="article-body"
              className="prose max-w-none prose-neutral dark:prose-invert"
            >
              {children}
            </article>
          </div>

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
        </div>

        <DefaultDocsToc headings={tocHeadings} {...tocLabels} />
      </main>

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
