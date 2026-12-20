import { fileURLToPath } from 'node:url'
import { configDefaults, defineConfig } from 'vitest/config'

export default defineConfig({
  oxc: { jsx: { runtime: 'automatic' } },
  // React Native is not installed in the monorepo: the unit tests of @evicons/react-native run against a double.
  resolve: {
    alias: {
      'react-native-svg': fileURLToPath(new URL('./packages/react-native/test/react-native-svg.double.ts', import.meta.url)),
      'react-native': fileURLToPath(new URL('./packages/react-native/test/react-native.double.ts', import.meta.url)),
    },
  },
  test: {
    environment: 'node',
    setupFiles: ['./vitest.setup.ts'],
    exclude: [...configDefaults.exclude, 'tests/visual/**', 'tests/consumer/**', 'tests/consumer-next/**', 'tests/consumer-rn/**', 'site/**'],
  },
})
