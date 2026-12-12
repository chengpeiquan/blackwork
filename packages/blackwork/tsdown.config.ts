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
    form: 'src/form/index.ts',
    lint: 'src/lint.ts',
    rsc: 'src/rsc.ts',
  },
})

export default defineConfig(withClientDirectives(config))
