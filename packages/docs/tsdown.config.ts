import { BundleFormat, createBaseConfig } from '@bassist/build-config/tsdown'
import { defineConfig } from 'tsdown'
import pkg from './package.json' with { type: 'json' }

const clientModules = [
  '/src/next/document-lang-sync.tsx',
  '/src/theme/components/docs-rail-scroll.tsx',
  '/src/theme/components/docs-scroll-reset.tsx',
  '/src/theme/components/docs-toc.tsx',
]

export default defineConfig({
  ...createBaseConfig({
    pkg,
    entry: {
      index: 'src/index.ts',
      next: 'src/next-plugin/index.ts',
      runtime: 'src/runtime.ts',
      theme: 'src/theme/index.ts',
    },
    format: [BundleFormat.CJS, BundleFormat.ESM],
  }),
  root: 'src',
  unbundle: true,
  outputOptions: {
    intro: ({ facadeModuleId }) =>
      clientModules.some((path) => facadeModuleId?.endsWith(path))
        ? '"use client";'
        : '',
  },
})
