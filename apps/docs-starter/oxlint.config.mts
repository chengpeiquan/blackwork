import preset from '@bassist/lint/oxlint' with { type: 'json' }
import structure from '@bassist/lint/structure' with { type: 'json' }

export default {
  ...preset,
  ...structure,
  rules: { ...preset.rules, ...structure.rules },
}
