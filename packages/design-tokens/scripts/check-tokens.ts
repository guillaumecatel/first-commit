/**
 * Validates the token architecture and accessibility, beyond Terrazzo's lint:
 *
 * 1. Every `*.tokens.json` file is referenced by the resolver.
 * 2. Modifiers are orthogonal: a token is owned by a single set or modifier.
 * 3. Every context of a modifier defines the same tokens.
 * 4. Component tokens alias semantic tokens (never primitives); only
 *    component-specific dimensions may be documented literals.
 * 5. Every contrast pair of `contrast.config.ts` meets WCAG 2.2 AA in every
 *    theme and brand.
 *
 * Run after `tz build`: it reads the generated `dist/tokens.js`.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import Color from 'colorjs.io'

import { type ContrastPair, contrastPairs } from '../contrast.config'
import { contextIds, modifiers, owners, referencedFiles } from '../lib/resolver'

const SRC = fileURLToPath(new URL('../src/', import.meta.url))
const errors: string[] = []
const fail = (message: string) => errors.push(message)

// 1. Unreferenced sources ----------------------------------------------------
const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(join(dir, entry.name))
      : entry.name.endsWith('.tokens.json')
        ? [relative(SRC, join(dir, entry.name))]
        : [],
  )
for (const file of walk(SRC)) {
  if (!referencedFiles.includes(file)) {
    fail(`${file} is not referenced by tokens.resolver.json`)
  }
}

// 2. Orthogonality ------------------------------------------------------------
const ownerOf = new Map<string, string>()
for (const [owner, ids] of Object.entries(owners)) {
  for (const id of ids) {
    const previous = ownerOf.get(id)
    if (previous) fail(`${id} is declared by both "${previous}" and "${owner}"`)
    ownerOf.set(id, owner)
  }
}

// 3. Complete contexts --------------------------------------------------------
for (const modifier of Object.keys(modifiers)) {
  const contexts = Object.entries(contextIds(modifier))
  const all = new Set(contexts.flatMap(([, ids]) => ids))
  for (const [context, ids] of contexts) {
    const missing = [...all].filter((id) => !ids.includes(id))
    if (missing.length) {
      fail(`${modifier}/${context} is missing ${missing.join(', ')}`)
    }
  }
}

// 4. Component tokens -----------------------------------------------------------
// Colors and shadows alias semantic tokens, so themes keep working. Other types
// alias a semantic token too, unless the value is specific to the component
// (a switch track width…): it is then a literal, documented by `$description`.
type Node = { [key: string]: Node | unknown }
const THEMED_TYPES = new Set(['color', 'shadow', 'border', 'gradient'])
const componentFiles = walk(SRC).filter((file) => file.startsWith('components'))
for (const file of componentFiles) {
  const visit = (node: Node, path: string[], inheritedType?: string) => {
    const type = (node.$type as string | undefined) ?? inheritedType
    if ('$value' in node) {
      const value = node.$value
      const id = path.join('.')
      const isAlias = typeof value === 'string' && /^\{[^}]+\}$/.test(value)
      if (isAlias && value.startsWith('{palette.')) {
        fail(
          `${file}: ${id} aliases the primitive ${value}; use a semantic token`,
        )
      } else if (!isAlias && type && THEMED_TYPES.has(type)) {
        fail(`${file}: ${id} is a ${type}: it must alias a semantic token`)
      } else if (!isAlias && !node.$description) {
        fail(
          `${file}: ${id} is a literal value: alias a semantic token or add a $description`,
        )
      }
      return
    }
    for (const [key, child] of Object.entries(node)) {
      if (!key.startsWith('$') && typeof child === 'object' && child !== null) {
        visit(child as Node, [...path, key], type)
      }
    }
  }
  visit(JSON.parse(readFileSync(join(SRC, file), 'utf8')), [])
}

// 5. Contrast -----------------------------------------------------------------
interface ColorValue {
  colorSpace: string
  components: (number | 'none')[]
  alpha?: number
}
type TokenSet = Record<string, { $type: string; $value: unknown }>

const { resolver } = (await import('../dist/tokens.js')) as unknown as {
  resolver: { apply(input: Record<string, string>): TokenSet }
}

const toColor = (value: ColorValue) =>
  new Color(
    value.colorSpace,
    value.components.map((c) => (c === 'none' ? 0 : c)) as [
      number,
      number,
      number,
    ],
    value.alpha ?? 1,
  )

const threshold = (pair: ContrastPair) => (pair.largeText ? 3 : 4.5)
let checked = 0

for (const theme of modifiers.theme) {
  for (const brand of modifiers.brand) {
    const tokens = resolver.apply({ theme, brand })
    for (const pair of contrastPairs) {
      const fg = tokens[pair.foreground]
      const bg = tokens[pair.background]
      if (!fg || !bg) {
        fail(
          `contrast: unknown token ${!fg ? pair.foreground : pair.background}`,
        )
        continue
      }
      const ratio = toColor(fg.$value as ColorValue).contrast(
        toColor(bg.$value as ColorValue),
        'WCAG21',
      )
      checked++
      if (ratio < threshold(pair)) {
        fail(
          `contrast [theme=${theme}, brand=${brand}] ${pair.foreground} on ${pair.background}: ` +
            `${ratio.toFixed(2)}:1, expected ${threshold(pair)}:1`,
        )
      }
    }
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} token error(s)\n`)
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}
console.log(
  `✔ Tokens valid: ${ownerOf.size} tokens, ${checked} contrast checks (WCAG 2.2 AA) across ${modifiers.theme.length} themes × ${modifiers.brand.length} brands`,
)
