import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const double = (name: string) => fileURLToPath(new URL(`../packages/react-native/test/${name}.double.ts`, import.meta.url))

// Unit tests of the site (separate from the root config, which excludes site/**).
// Run from the repo root: `npm run test:site:unit` (after `npm run build`, the snippets import the built packages).
export default defineConfig({
  root: import.meta.dirname,
  oxc: { jsx: { runtime: 'automatic' } },
  // The React Native examples of the docs render against the doubles of the package's unit tests.
  resolve: { alias: { 'react-native-svg': double('react-native-svg'), 'react-native': double('react-native') } },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.{ts,tsx}'],
  },
})
