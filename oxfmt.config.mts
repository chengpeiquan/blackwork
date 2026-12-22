import preset from '@bassist/lint/oxfmt' with { type: 'json' }
import tailwind from './tailwind.lint.mts'

export default {
  ...preset,
  ...tailwind.oxfmt,
  ignorePatterns: [
    '**/dist/**',
    '**/.worktrees/**',
    '**/.next-*/**',
    '**/node_modules/**',
    '**/.git/**',
    '**/.next/**',
    '**/out/**',
    '**/CHANGELOG.md',
    '**/docs/plans/**',
    '**/*.d.ts',
  ],
  sortPackageJson: false,
}
