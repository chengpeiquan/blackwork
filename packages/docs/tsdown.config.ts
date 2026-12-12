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
    next: 'src/next-plugin/index.ts',
    runtime: 'src/runtime.ts',
    theme: 'src/theme/index.ts',
  },
})

export default defineConfig(
  withClientDirectives({ ...config, root: 'src', unbundle: true }),
)
