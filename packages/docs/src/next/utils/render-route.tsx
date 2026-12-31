import { DefaultContentShell } from '../../theme/components/content-shell'
import { DefaultDocsShell } from '../../theme/components/docs-shell'
import { DefaultHomeShell } from '../../theme/components/home-shell'
import { getEntrySectionConfig } from '../../theme/utils/shell-shared'
import { loadDocContent } from './load-doc-content'
import type { NormalizedDocsConfig } from '../../config/types'
import type { DocsRouteResolution } from '../../routing/resolve-docs-route'
import type { DocsSource } from '../../source/types'
import type { ReactNode } from 'react'
import { RedirectPage } from '../components/redirect-page'

export interface DocsPageAdapterHooks {
  onNotFound?: () => ReactNode | Promise<ReactNode>
  onRedirect?: (href: string) => ReactNode | Promise<ReactNode>
}

export const renderResolvedDocsRoute = async ({
  config,
  onNotFound,
  onRedirect,
  resolution,
  source,
}: {
  config: NormalizedDocsConfig
  resolution: DocsRouteResolution
  source: DocsSource
} & DocsPageAdapterHooks): Promise<ReactNode> => {
  if (resolution.kind === 'notFound') {
    return onNotFound ? await onNotFound() : null
  }

  if (resolution.kind === 'redirect') {
    return onRedirect ? (
      await onRedirect(resolution.entry.href)
    ) : (
      <RedirectPage href={resolution.entry.href} />
    )
  }

  if (resolution.slugSegments.length === 0) {
    return (
      <DefaultHomeShell
        config={config}
        locale={resolution.locale}
        source={source}
      />
    )
  }

  const compiled = await loadDocContent({
    config,
    entry: resolution.entry,
    source,
  })

  const sectionConfig = getEntrySectionConfig(config, resolution.entry)

  if (sectionConfig.layout === 'content') {
    return (
      <DefaultContentShell
        config={config}
        entry={resolution.entry}
        headings={compiled.headings}
        source={source}
      >
        {compiled.jsxElement}
      </DefaultContentShell>
    )
  }

  return (
    <DefaultDocsShell
      config={config}
      entry={resolution.entry}
      headings={compiled.headings}
      source={source}
    >
      {compiled.jsxElement}
    </DefaultDocsShell>
  )
}
