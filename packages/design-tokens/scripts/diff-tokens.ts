/**
 * Compares two builds of the tokens and prints a Markdown report: added,
 * removed and changed tokens (per theme, brand and density), and the
 * component styles that read them.
 *
 *   bun scripts/diff-tokens.ts <base dist dir> <head dist dir> [components src dir]
 *
 * Removing or renaming a token is a breaking change: the report flags it so the
 * changeset can be a major bump.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

type TokenSet = Record<
  string,
  { $type: string; $value: unknown; aliasOf?: string }
>
interface Resolver {
  apply(input: Record<string, string>): TokenSet | undefined
  listPermutations(): Record<string, string>[]
}

const [baseDir, headDir, componentsDir] = process.argv.slice(2)
if (!baseDir || !headDir) {
  console.error(
    'usage: diff-tokens.ts <base dist> <head dist> [components src]',
  )
  process.exit(2)
}

const load = async (dir: string) =>
  (await import(pathToFileURL(resolve(dir, 'tokens.js')).href))
    .resolver as Resolver

const [base, head] = await Promise.all([load(baseDir), load(headDir)])

const key = (input: Record<string, string>) =>
  Object.entries(input)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}=${v}`)
    .join(', ')

/** Value as written in the source: the alias when there is one. */
const show = (token: TokenSet[string]) =>
  token.aliasOf ? `{${token.aliasOf}}` : JSON.stringify(token.$value)

// Permutations of the head build; each is compared with the base permutation
// sharing its inputs (a new modifier falls back to the base default).
const headPermutations = head.listPermutations()
const added = new Set<string>()
const removed = new Set<string>()
const changed = new Map<string, Map<string, string>>()

for (const input of headPermutations) {
  const headSet = head.apply(input) ?? {}
  const baseSet =
    base.apply(input) ??
    base.apply(
      Object.fromEntries(
        Object.entries(input).filter(([name]) =>
          base.listPermutations().some((p) => name in p),
        ),
      ),
    ) ??
    {}
  for (const id of Object.keys(headSet)) {
    if (!(id in baseSet)) added.add(id)
    else if (show(baseSet[id]) !== show(headSet[id])) {
      const byInput = changed.get(id) ?? new Map<string, string>()
      byInput.set(key(input), `${show(baseSet[id])} → ${show(headSet[id])}`)
      changed.set(id, byInput)
    }
  }
  for (const id of Object.keys(baseSet)) if (!(id in headSet)) removed.add(id)
}

// Component styles reading a token directly (`--ds-<id>`).
const styleFiles: { name: string; source: string }[] = []
if (componentsDir && statSync(componentsDir, { throwIfNoEntry: false })) {
  for (const entry of readdirSync(componentsDir)) {
    for (const file of ['styles.ts', 'index.ts']) {
      const path = join(componentsDir, entry, file)
      if (statSync(path, { throwIfNoEntry: false })) {
        styleFiles.push({ name: entry, source: readFileSync(path, 'utf8') })
      }
    }
  }
}
const readers = (id: string) => {
  const variable = `--ds-${id.replaceAll('.', '-')}`
  return [
    ...new Set(
      styleFiles
        .filter((file) => new RegExp(`${variable}(?![\\w-])`).test(file.source))
        .map((file) => file.name),
    ),
  ].sort()
}

// ---------------------------------------------------------------- report

const lines: string[] = ['## Design tokens diff', '']
if (!added.size && !removed.size && !changed.size) {
  lines.push('No token changes.')
} else {
  lines.push(
    `**${added.size}** added · **${changed.size}** changed · **${removed.size}** removed`,
    '',
  )
  if (removed.size) {
    lines.push(
      '### ⚠️ Removed (breaking)',
      '',
      'Applications referencing these tokens (`--ds-*`, Tailwind utilities, `tokens.js`) will break: plan a major version.',
      '',
    )
    for (const id of [...removed].sort()) {
      const used = readers(id)
      lines.push(
        `- \`${id}\`${used.length ? ` — still read by ${used.join(', ')}` : ''}`,
      )
    }
    lines.push('')
  }
  if (changed.size) {
    lines.push(
      '### Changed',
      '',
      '| Token | Value | Read by |',
      '| --- | --- | --- |',
    )
    for (const [id, byInput] of [...changed].sort(([a], [b]) =>
      a.localeCompare(b),
    )) {
      const values = [...new Set(byInput.values())]
      const value =
        values.length === 1 && byInput.size === headPermutations.length
          ? values[0]
          : [...byInput].map(([input, v]) => `${input}: ${v}`).join('<br>')
      lines.push(`| \`${id}\` | ${value} | ${readers(id).join(', ') || '—'} |`)
    }
    lines.push('')
  }
  if (added.size) {
    lines.push('### Added', '')
    for (const id of [...added].sort()) lines.push(`- \`${id}\``)
    lines.push('')
  }
  lines.push(
    '_Semantic tokens are read through Tailwind utilities and component tokens: a change to `color.*`, `control.*` or `typography.*` affects every component using them._',
  )
}

console.log(lines.join('\n'))
// Exit 0: the report informs, the contrast and structure checks gate the build.
