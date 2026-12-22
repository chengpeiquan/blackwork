import preset from '@bassist/lint/oxlint' with { type: 'json' }
import structure from '@bassist/lint/structure' with { type: 'json' }
import tailwind from './tailwind.lint.mts'

export default {
  ...preset,
  ...tailwind.oxlint,
  jsPlugins: [...structure.jsPlugins, ...tailwind.oxlint.jsPlugins],
  plugins: [
    ...preset.plugins,
    'react',
    'react-perf',
    'jsx-a11y',
    'vitest',
    'import',
  ],
  ignorePatterns: [
    '**/dist/**',
    '**/.worktrees/**',
    '**/.next-*/**',
    '**/node_modules/**',
    '**/.git/**',
    '**/.next/**',
    '**/out/**',
    '**/docs/plans/**',
    '**/*.d.ts',
  ],
  rules: {
    ...preset.rules,
    ...structure.rules,
    ...tailwind.oxlint.rules,
    'import/no-unassigned-import': ['error', { allow: ['**/*.css'] }],
    'jsx-a11y/heading-has-content': 'off',
    'jsx-a11y/media-has-caption': 'off',
    'jsx-a11y/no-autofocus': 'off',
    'jsx-a11y/no-redundant-roles': 'off',
    'jsx-a11y/prefer-tag-over-role': 'off',
    'jsx-a11y/anchor-is-valid': 'off',
    'no-underscore-dangle': 'off',
    'react/react-in-jsx-scope': 'off',
    'react/display-name': 'off',
    'vitest/require-mock-type-parameters': 'off',
  },
  overrides: [
    ...structure.overrides,
    {
      files: ['{packages,apps,docs}/**/*.{js,jsx,ts,tsx}'],
      rules: {
        'import/first': 'error',
        'import/no-duplicates': 'error',
        'import/no-mutable-exports': 'error',
        'import/no-named-default': 'error',
        'import/no-self-import': 'error',
        'import/no-webpack-loader-syntax': 'error',
      },
    },
    {
      files: ['packages/blackwork/src/{components/ui,form}/*.tsx'],
      rules: { 'react/only-export-components': 'off' },
    },
  ],
}
