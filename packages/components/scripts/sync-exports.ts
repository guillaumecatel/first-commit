/**
 * Writes one `exports` entry per module of `src/` in package.json:
 *
 *   "./accordion": {
 *     "types": "./src/accordion/index.ts",
 *     "svelte": "./src/accordion/index.ts",
 *     "default": "./src/accordion/index.ts"
 *   }
 *
 * Exports point to the sources so Storybook's docgen reads the TypeScript props
 * of the components (the args table stays empty with the compiled `dist`).
 * The package is only consumed inside the monorepo, by Vite.
 *
 *   bun scripts/sync-exports.ts           write package.json
 *   bun scripts/sync-exports.ts --check   fail when package.json is out of date
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const PACKAGE = join(ROOT, 'package.json')
const check = process.argv.includes('--check')

const modules = readdirSync(join(ROOT, 'src'), { withFileTypes: true })
  .filter(
    (entry) =>
      entry.isDirectory() &&
      existsSync(join(ROOT, 'src', entry.name, 'index.ts')),
  )
  .map((entry) => entry.name)
  .sort()

// Keys sorted like Syncpack sorts them (`sortAz` includes `exports`).
const exports: Record<string, unknown> = Object.fromEntries(
  [
    ...modules.map((name) => {
      const entry = `./src/${name}/index.ts`
      return [`./${name}`, { types: entry, svelte: entry, default: entry }]
    }),
    ['./package.json', './package.json'],
  ].sort(([a], [b]) => ((a as string) < (b as string) ? -1 : 1)),
)

const manifest = JSON.parse(readFileSync(PACKAGE, 'utf8'))

// Compared as data: Biome and Syncpack own the formatting of package.json.
if (JSON.stringify(manifest.exports) === JSON.stringify(exports)) {
  console.log(
    `✔ package.json exports are up to date (${modules.length} modules)`,
  )
} else if (check) {
  console.error(
    '✗ package.json exports are out of date: run `bun run sync:exports` in packages/components',
  )
  process.exit(1)
} else {
  writeFileSync(
    PACKAGE,
    `${JSON.stringify({ ...manifest, exports }, null, 2)}\n`,
  )
  console.log(`✔ package.json exports written (${modules.length} modules)`)
}
