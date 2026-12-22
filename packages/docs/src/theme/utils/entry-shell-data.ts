import { resolveThemeSlots } from '../slots'
import { defineConfig } from '../../config/define-config'
import { buildHeaderNavigation } from '../../navigation/build-header-nav'
import { buildLocaleLinks } from '../../navigation/build-locale-links'
import { buildPager } from '../../navigation/build-pager'
import { resolveSidebar } from '../../navigation/resolve-sidebar'
import {
  getEntrySectionConfig,
  getEntrySectionKey,
  getPagefindFilterEntries,
  getPagefindFilters,
  getSectionEntries,
  getThemeLabels,
  getThemeSocialLinks,
  getTocHeadings,
  getTocLabels,
} from './shell-shared'
import type { EntryShellProps } from './entry-shell-types'

export type { EntryShellProps } from './entry-shell-types'

export const getEntryShellData = (
  { config, entry, source, headings = [] }: Omit<EntryShellProps, 'children'>,
  showSidebar: boolean,
) => {
  const normalizedConfig = defineConfig(config)
  const entries = source.getEntries(entry.locale)
  const sectionKey = getEntrySectionKey(entry)
  const sectionConfig = getEntrySectionConfig(normalizedConfig, entry)
  const usesManualSidebar = Array.isArray(sectionConfig.sidebar)
  const sectionEntries = getSectionEntries(entries, entry)
  const resolvedSidebar =
    showSidebar || usesManualSidebar
      ? resolveSidebar({
          config: normalizedConfig,
          entries,
          currentHref: entry.href,
          sectionKey,
        })
      : []
  const pager = buildPager({
    entries: sectionEntries,
    currentHref: entry.href,
    ...(usesManualSidebar ? { sidebar: resolvedSidebar } : {}),
  })
  const navigation = buildHeaderNavigation({
    config: normalizedConfig,
    currentHref: entry.href,
    locale: entry.locale,
    source,
  })
  const localeLinks = buildLocaleLinks({
    config: normalizedConfig,
    entry,
    source,
  })
  const tocHeadings = getTocHeadings(headings)
  const tocLabels = getTocLabels(normalizedConfig, entry.locale)
  const themeLabels = getThemeLabels(normalizedConfig, entry.locale)
  const socialLinks = getThemeSocialLinks(normalizedConfig, entry.locale)
  const homeHref = source.getCanonicalHref(entry.locale, [])
  const pagefindFilters = getPagefindFilters({
    layout: sectionConfig.layout,
    locale: entry.locale,
    section: sectionKey,
  })
  const pagefindFilterEntries = getPagefindFilterEntries(pagefindFilters)
  return {
    slots: resolveThemeSlots(normalizedConfig.slots),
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
  }
}
