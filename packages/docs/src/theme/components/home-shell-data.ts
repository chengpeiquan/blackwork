import { defineConfig } from '../../config/define-config'
import { buildHeaderNavigation } from '../../navigation/build-header-nav'
import { buildLocaleLinks } from '../../navigation/build-locale-links'
import { createHomeData } from '../create-home-data'
import { resolveThemeSlots } from '../slots'
import {
  getPagefindFilterEntries,
  getPagefindFilters,
  getThemeLabels,
  getThemeSocialLinks,
} from './shell-shared'
import type { DocsConfig, NormalizedDocsConfig } from '../../config/types'
import type { DocsSource } from '../../source/types'
import type { DocsThemeLocaleLink } from '../types'

export interface DefaultHomeShellProps {
  config?: DocsConfig | NormalizedDocsConfig
  locale: string
  source: DocsSource
}
const getLocaleLinks = (
  config: NormalizedDocsConfig,
  locale: string,
  source: DocsSource,
): DocsThemeLocaleLink[] => {
  const homeEntry = source.getEntry(locale, [])

  if (homeEntry) {
    return buildLocaleLinks({
      config,
      entry: homeEntry,
      source,
    })
  }

  return source.getLocaleCodes().map((code) => {
    const definition = Object.values(config.content.locales ?? {}).find(
      (item) => item.code === code,
    )

    return {
      locale: code,
      href: source.getCanonicalHref(code, []),
      label: definition?.label,
      lang: definition?.lang,
      current: code === locale,
    }
  })
}

export const getHomeShellData = ({
  config,
  source,
  locale,
}: DefaultHomeShellProps) => {
  const normalizedConfig = defineConfig(config)
  const home = createHomeData({
    config: normalizedConfig,
    locale,
    source,
  })
  const navigation = buildHeaderNavigation({
    config: normalizedConfig,
    currentHref: home.homeHref,
    locale,
    source,
  })
  const localeLinks = getLocaleLinks(normalizedConfig, locale, source)
  const themeLabels = getThemeLabels(normalizedConfig, locale)
  const socialLinks = getThemeSocialLinks(normalizedConfig, locale)
  const slots = resolveThemeSlots(normalizedConfig.slots)
  const pagefindFilters = getPagefindFilters({
    locale,
  })
  const pagefindFilterEntries = getPagefindFilterEntries(pagefindFilters)
  return {
    normalizedConfig,
    home,
    navigation,
    localeLinks,
    themeLabels,
    socialLinks,
    slots,
    pagefindFilterEntries,
  }
}
