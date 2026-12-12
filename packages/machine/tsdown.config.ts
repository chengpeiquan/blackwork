import { BundleFormat, createBaseConfig } from '@bassist/build-config/tsdown'
import { defineConfig } from 'tsdown'
import pkg from './package.json' with { type: 'json' }

export default defineConfig({
  ...createBaseConfig({
    pkg,
    entry: {
      index: 'src/index.ts',
      runtime: 'src/runtime.ts',
      'code-block': 'src/runtime/code-block.tsx',
      server: 'src/server.ts',
      'next-adapter': 'src/next-adapter.tsx',
    },
    format: [BundleFormat.CJS, BundleFormat.ESM],
  }),
  outputOptions: {
    intro: ({ isEntry, name }) =>
      isEntry && ['runtime', 'code-block'].includes(name)
        ? '"use client";'
        : '',
  },
})
