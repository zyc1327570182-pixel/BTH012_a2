import config from 'neostandard'
import { defineConfig } from 'eslint/config'

// The template imports a factory. ESLint needs the rules returned by it.
export default defineConfig([
  config({ env: ['browser', 'node'] })
])
