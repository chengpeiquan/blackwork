import { mergeComponents, type ComponentMap } from '@blackwork/machine'
import { defaultDocsComponents } from './default-docs-components'

/** Keeps the default table, code and article renderers unless replaced by a later layer. */
export const mergeDocsComponents = (
  ...layers: Array<ComponentMap | undefined>
) => {
  return mergeComponents(defaultDocsComponents, ...layers)
}
