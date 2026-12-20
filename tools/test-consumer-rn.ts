/**
 * Consumer smoke test for @evicons/react-native (tests/consumer-rn).
 * The monorepo compiles the package against a stand-in for the `react-native-svg` types and
 * unit-tests it with a double, because React Native is not installed here. This test closes
 * that gap: it packs the package as a tarball, installs it next to the real `react-native`,
 * `react-native-svg` and `react-native-web`, type-checks a small app and renders it to markup
 * through the web implementation of `react-native-svg`. Run `npm run build` first.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, renameSync, rmSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const app = join(root, 'tests/consumer-rn')
// See tools/test-consumer-next.ts: a user-level `allow-scripts` setting would refuse the install.
const env = { ...process.env, npm_config_allow_scripts: '' }
const run = (cmd: string, args: string[]) => execFileSync(cmd, args, { cwd: app, env, stdio: 'inherit' })

if (!existsSync(join(root, 'packages/react-native/dist/index.js'))) {
  throw new Error('packages/react-native/dist is missing – run `npm run build` first')
}

const packed = JSON.parse(
  execFileSync('npm', ['pack', '-w', '@evicons/react-native', '--pack-destination', app, '--json'], {
    cwd: root,
    encoding: 'utf8',
  }),
) as Array<{ filename: string }>
renameSync(join(app, packed[0]!.filename), join(app, 'evicons-react-native.tgz'))

rmSync(join(app, 'node_modules/@evicons'), { recursive: true, force: true })
rmSync(join(app, 'out'), { recursive: true, force: true })
run('npm', ['install', '--no-audit', '--no-fund', '--no-package-lock', '--ignore-scripts'])
run('npx', ['tsc', '-p', 'tsconfig.json'])
run('npx', [
  'esbuild',
  'app.tsx',
  '--bundle',
  '--platform=node',
  '--format=esm',
  '--jsx=automatic',
  '--alias:react-native=react-native-web',
  '--resolve-extensions=.web.tsx,.web.ts,.web.js,.tsx,.ts,.js,.json',
  '--main-fields=module,main',
  '--banner:js=import { createRequire } from "node:module"; const require = createRequire(import.meta.url);',
  '--outfile=out/app.mjs',
  '--log-level=warning',
])
const html = execFileSync('node', ['out/app.mjs'], { cwd: app, encoding: 'utf8' })

const expected = [
  'viewBox="0 0 24 24"',
  'width="20"',
  'stroke-width="2"',
  'stroke-linecap="round"',
  'aria-label="Type 2"',
  'role="img"',
  // icons without a name are hidden from screen readers
  'aria-hidden="true"',
  'aria-label="AC charger"',
  // absoluteStrokeWidth at size 48: 1.5 × 24 / 48
  'stroke-width="0.75"',
  // the Type 2 face
  'M7.101 5h9.798',
  // filled marker
  'fill="#16a34a"',
]
const missing = expected.filter((s) => !html.includes(s))
const unwanted = ['importantForAccessibility', 'accessibilityElementsHidden', 'accessible='].filter((s) => html.includes(s))
if (unwanted.length > 0) {
  console.error(html)
  console.error(`consumer-rn: rendered markup has native-only attributes: ${unwanted.join(', ')}`)
  process.exitCode = 1
} else if (missing.length > 0) {
  console.error(html)
  console.error(`consumer-rn: rendered markup lacks ${missing.join(', ')}`)
  process.exitCode = 1
} else {
  console.log(`consumer-rn: OK (types checked against react-native-svg, ${expected.length} markers found in the rendered markup)`)
}
