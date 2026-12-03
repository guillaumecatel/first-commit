/**
 * Guards the "design tokens only" rule of the component styles.
 *
 * For every class used in `src/**\/styles.ts` and `src/recipes`:
 *
 * 1. It must compile against the design system theme. Tailwind silently drops
 *    unknown classes, so a typo or a removed token would otherwise go unnoticed.
 * 2. Arbitrary values must not hard-code colors or lengths (`bg-[#fff]`,
 *    `p-[13px]`): use a token.
 * 3. CSS variables must be existing design tokens (`--ds-*`) or variables set at runtime
 *    by Ark UI (`--reference-width`, `--height`…).
 * 4. Text colors are text tokens, whose contrast is checked.
 * 5. Numeric utilities that bypass the token scales (`opacity-50`, `z-10`,
 *    `duration-300`…) are not allowed.
 *
 * Every family of component tokens must also be read by a style file.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { __unstable__loadDesignSystem } from 'tailwindcss'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const SRC = join(ROOT, 'src')

/** CSS variables set at runtime (mostly by Ark UI), that styles may read. */
const RUNTIME_VARS = [
  /^--ds-/,
  /^--(width|height|left|top|x|y|scale|opacity|z-index|depth)$/,
  /^--(reference-width|available-height|available-width)$/,
  /^--(trigger|viewport)-(width|height|x|y)$/,
  /^--(size|thickness|radius|percent)$/,
  /^--(arrow-size|arrow-background|transition-duration|transition-timing-function)$/,
  /^--(thumb-size|range|toc-depth|marquee-spacing|slide-from)$/,
  /^--tour-z-index$/,
  // Parameters of the template animations (`animate-swap-in`…).
  /^--swap-(scale|rotate-from|rotate-to)$/,
]

/** Literal colors and absolute lengths in arbitrary values. */
const HARD_CODED = [
  /#[0-9a-f]{3,8}\b/i,
  /\b(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch|color)\(/i,
  /(?<![\w-])-?\d*\.?\d+(px|rem|em|pt|ch)\b/,
]

/** Utilities with a bare number instead of a token. */
const NUMERIC_UTILITY =
  /(^|:)-?(opacity|z|duration|delay|ring|outline|border(-[xytrblse])?|rounded(-[a-z]+)?|shadow|blur)-[1-9]\d*$/

/**
 * Text colors must be text tokens (`text-fg*`, `text-<tone>-fg`,
 * `text-<tone>-on-solid`…), whose contrast is checked by the design tokens.
 * Background and border tokens have no contrast guarantee as text.
 */
const NON_TEXT_COLOR =
  /(^|:)text-((accent|neutral|danger|warning|success|info)-(solid|solid-hover|solid-active|subtle|subtle-hover|border)|border(-strong)?|bg-[\w-]+|surface(-[\w-]+)?|control-(bg|bg-hover|bg-disabled|border|border-hover|track)|focus-ring|backdrop)$/

/** Markers that are not utilities by themselves. */
const MARKERS = /^(group|peer)(\/[\w-]+)?$/

/** Values of variant props (`size: 'sm'`), not classes. */
const VARIANT_VALUE =
  /\b(variant|tone|size|orientation|height|iconOnly|type)\s*:\s*$/

// ---------------------------------------------------------------- classes

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? walk(join(dir, entry.name))
      : entry.name === 'styles.ts' || dir.endsWith('recipes')
        ? [join(dir, entry.name)]
        : [],
  )

/** Class candidates of a file, with the line they appear on. */
function candidates(file: string): { candidate: string; line: number }[] {
  const source = readFileSync(file, 'utf8')
    // Comments, kept as blank lines so line numbers stay right.
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '))
    .replace(/\/\/.*$/gm, '')
  const found: { candidate: string; line: number }[] = []
  // String literals (quotes and template literals), skipping object keys and
  // imports.
  const literal = /(['`])((?:(?!\1)[^\\]|\\.)*)\1(\s*:)?/g
  for (const match of source.matchAll(literal)) {
    const [, , body, isKey] = match
    if (isKey || body.startsWith('.') || body.includes('tailwind-variants'))
      continue
    if (
      VARIANT_VALUE.test(
        source.slice(Math.max(0, match.index - 20), match.index),
      )
    )
      continue
    const line = source.slice(0, match.index).split('\n').length
    const text = body.replace(/\$\{(?:[^{}]|\{[^{}]*\})*\}/g, ' ')
    const tokens = text.split(/\s+/).filter(Boolean)
    // A lone word without a dash or a colon is a variant value (`'md'`).
    if (tokens.length === 1 && !/[-:[(]/.test(tokens[0])) continue
    for (const candidate of tokens) {
      if (!MARKERS.test(candidate)) found.push({ candidate, line })
    }
  }
  return found
}

// ---------------------------------------------------------------- design system

const tokensPackage = dirname(
  fileURLToPath(
    import.meta.resolve('@first-commit/design-tokens/package.json'),
  ),
)
const tailwindPackage = dirname(
  fileURLToPath(import.meta.resolve('tailwindcss/package.json')),
)

const entry = join(tokensPackage, 'dist/tokens.tailwind.css')
const designSystem = await __unstable__loadDesignSystem(
  readFileSync(entry, 'utf8'),
  {
    base: dirname(entry),
    async loadStylesheet(id, base) {
      const path =
        id === 'tailwindcss'
          ? join(tailwindPackage, 'index.css')
          : id.startsWith('tailwindcss/')
            ? join(tailwindPackage, id.slice('tailwindcss/'.length))
            : resolve(base, id)
      return { path, base: dirname(path), content: readFileSync(path, 'utf8') }
    },
  },
)

/** Every `--ds-*` variable the tokens define. */
const definedVars = new Set(
  readFileSync(join(tokensPackage, 'dist/tokens.css'), 'utf8').match(
    /--ds-[\w-]+(?=\s*:)/g,
  ),
)

// ---------------------------------------------------------------- checks

const errors: string[] = []
let checked = 0

for (const file of walk(SRC)) {
  const where = (line: number) => `${relative(ROOT, file)}:${line}`
  const list = candidates(file)
  const css = designSystem.candidatesToCss(list.map((c) => c.candidate))

  list.forEach(({ candidate, line }, i) => {
    checked++
    if (!css[i]) {
      errors.push(
        `${where(line)} "${candidate}" does not compile (unknown utility or token)`,
      )
      return
    }
    const arbitrary = candidate.match(/\[[^\]]*\]|\([^)]*\)/g) ?? []
    for (const value of arbitrary) {
      if (HARD_CODED.some((pattern) => pattern.test(value))) {
        errors.push(
          `${where(line)} "${candidate}" hard-codes a value: use a design token`,
        )
      }
      for (const [variable] of value.matchAll(/--[\w-]+/g)) {
        if (!RUNTIME_VARS.some((pattern) => pattern.test(variable))) {
          errors.push(
            `${where(line)} "${candidate}" reads ${variable}, which is not a design token`,
          )
        } else if (variable.startsWith('--ds-') && !definedVars.has(variable)) {
          errors.push(
            `${where(line)} "${candidate}" reads ${variable}, which no token defines`,
          )
        }
      }
    }
    if (NON_TEXT_COLOR.test(candidate)) {
      errors.push(
        `${where(line)} "${candidate}" uses a background or border color as text: use a text token (text-fg*, text-<tone>-fg, text-<tone>-on-solid)`,
      )
    }
    if (NUMERIC_UTILITY.test(candidate)) {
      errors.push(`${where(line)} "${candidate}" bypasses the token scale`)
    }
  })
}

// ---------------------------------------------------------------- families
// Every family of component tokens (one file in the design tokens) must be
// read by at least one style file: a family nobody reads is dead weight.

const styleSources = readdirSync(SRC, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .flatMap((entry) =>
    ['styles.ts', 'index.ts']
      .map((name) => join(SRC, entry.name, name))
      .filter((path) => existsSync(path))
      .map((path) => readFileSync(path, 'utf8')),
  )

const familiesDir = join(tokensPackage, 'src/components')
for (const file of readdirSync(familiesDir)) {
  const family = file.replace('.tokens.json', '')
  if (!styleSources.some((source) => source.includes(`--ds-${family}-`))) {
    errors.push(
      `design-tokens/src/components/${file}: no style file reads --ds-${family}-*`,
    )
  }
}

// ---------------------------------------------------------------- conflicts
// `tailwind-variants/lite` does not merge classes: when two classes of a
// resolved slot set the same property in the same state, the winner depends on
// Tailwind's output order, not on the order of the classes. Every combination
// of variants of every recipe is resolved and checked.

/**
 * Properties a class sets, keyed by its variant chain (`hover:`) and the
 * pseudo-element they apply to. Ignored: `@property` rules, Tailwind's internal
 * `--tw-*` variables, `content` (repeated by every `before:`/`after:` class),
 * and values composed through `--tw-*` variables (`text-label-sm` +
 * `tracking-wide` is how Tailwind overrides a letter spacing).
 */
function declarations(candidate: string, css: string): string[] {
  const chain = candidate.slice(0, candidate.lastIndexOf(':') + 1)
  const keys = new Set<string>()
  const stack: string[] = []
  let buffer = ''
  for (const char of css) {
    if (char === '{') {
      stack.push(buffer.trim())
      buffer = ''
    } else if (char === '}') {
      stack.pop()
      buffer = ''
    } else if (char === ';') {
      const match = /^\s*([a-z-]+)\s*:\s*([\s\S]*)$/.exec(buffer)
      buffer = ''
      if (!match || stack.some((s) => s.startsWith('@property'))) continue
      const [, property, value] = match
      if (property.startsWith('--') || property === 'content') continue
      if (value.includes('var(--tw-')) continue
      const pseudo = stack.filter((s) => s.includes('::')).join('')
      keys.add(`${chain}${pseudo}${property}`)
    } else {
      buffer += char
    }
  }
  return [...keys]
}

type Recipe = ((props?: Record<string, unknown>) => unknown) & {
  variants?: Record<string, Record<string, unknown>>
}

function combinations(variants: Record<string, Record<string, unknown>>) {
  let combos: Record<string, string | boolean>[] = [{}]
  for (const [name, values] of Object.entries(variants)) {
    const keys = Object.keys(values).map((k) =>
      k === 'true' ? true : k === 'false' ? false : k,
    )
    combos = combos.flatMap((combo) =>
      keys.map((k) => ({ ...combo, [name]: k })),
    )
  }
  return combos
}

let resolved = 0
const reported = new Set<string>()
for (const file of walk(SRC).filter((f) => f.endsWith('.ts'))) {
  const module = (await import(file)) as Record<string, unknown>
  for (const [name, recipe] of Object.entries(module)) {
    if (typeof recipe !== 'function') continue
    const { variants = {} } = recipe as Recipe
    for (const combo of combinations(variants)) {
      const output = (recipe as Recipe)(combo)
      const classes: Record<string, string> =
        typeof output === 'string'
          ? { base: output }
          : Object.fromEntries(
              Object.entries(output as Record<string, () => string>).map(
                ([slot, fn]) => [slot, fn()],
              ),
            )
      for (const [slot, value] of Object.entries(classes)) {
        resolved++
        const list = [...new Set(value.split(/\s+/).filter(Boolean))]
        const css = designSystem.candidatesToCss(list)
        const owners = new Map<string, string>()
        list.forEach((candidate, i) => {
          for (const key of declarations(candidate, css[i] ?? '')) {
            const other = owners.get(key)
            if (other && other !== candidate) {
              const id = `${relative(ROOT, file)} ${name}.${slot}: ${other} ↔ ${candidate}`
              if (!reported.has(id)) {
                reported.add(id)
                errors.push(
                  `${id} both set "${key}" (variants ${JSON.stringify(combo)})`,
                )
              }
            }
            owners.set(key, candidate)
          }
        })
      }
    }
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} style error(s)\n`)
  for (const error of [...new Set(errors)]) console.error(`  - ${error}`)
  process.exit(1)
}
console.log(
  `✔ ${checked} classes compile and only use design tokens; ${resolved} resolved slots have no conflicting classes`,
)
