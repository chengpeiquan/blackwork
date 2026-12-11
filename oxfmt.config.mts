import preset from '@bassist/lint/oxfmt' with { type: 'json' }

export default {
  ...preset,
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
  overrides: [
    {
      files: ['packages/blackwork/src/**/*.{js,jsx,ts,tsx}'],
      options: {
        sortTailwindcss: {
          stylesheet: 'packages/blackwork/src/styles/tailwind.css',
          functions: ['cn', 'clsx', 'cva'],
        },
      },
    },
  ],
  sortPackageJson: false,
}
