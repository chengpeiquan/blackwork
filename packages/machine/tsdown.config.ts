import {
  createBaseConfig,
  withClientDirectives,
} from '@bassist/build-config/tsdown'
import { defineConfig } from 'tsdown'
import pkg from './package.json' with { type: 'json' }

const config = createBaseConfig({
  pkg,
  entry: {
    index: 'src/index.ts',
    runtime: 'src/runtime.ts',
    'code-block': 'src/runtime/code-block.tsx',
    server: 'src/server.ts',
    'next-adapter': 'src/next-adapter.tsx',
  },
})

export default defineConfig(withClientDirectives(config))
