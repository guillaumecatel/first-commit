/**
 * Reads `src/tokens.resolver.json` to know, for every set and modifier, which
 * token IDs it owns. The CSS output relies on it to put each token in the right
 * block, and `scripts/check-tokens.ts` to validate the sources.
 */
import { readFileSync } from 'node:fs'

export const VAR_PREFIX = 'ds'

const SRC = new URL('../src/', import.meta.url)

interface Ref {
  $ref: string
}

interface ResolverSource {
  resolutionOrder: Ref[]
  sets: Record<string, { sources: Ref[] }>
  modifiers: Record<
    string,
    { default: string; contexts: Record<string, Ref[]> }
  >
}

export const resolverSource: ResolverSource = JSON.parse(
  readFileSync(new URL('tokens.resolver.json', SRC), 'utf8'),
)

type TokenTree = { [key: string]: TokenTree | unknown }

/** Lists the token IDs declared in a DTCG file. */
export function tokenIds(file: string): string[] {
  const tree: TokenTree = JSON.parse(readFileSync(new URL(file, SRC), 'utf8'))
  const ids: string[] = []
  const walk = (node: TokenTree, path: string[]) => {
    if ('$value' in node) {
      ids.push(path.join('.'))
      return
    }
    for (const [key, child] of Object.entries(node)) {
      if (key.startsWith('$') || typeof child !== 'object' || child === null)
        continue
      walk(child as TokenTree, [...path, key])
    }
  }
  walk(tree, [])
  return ids
}

const idsOf = (refs: Ref[]) => [
  ...new Set(refs.flatMap((ref) => tokenIds(ref.$ref))),
]

/** Contexts of each modifier, default first. */
export const modifiers = Object.fromEntries(
  Object.entries(resolverSource.modifiers).map(([name, modifier]) => [
    name,
    [
      modifier.default,
      ...Object.keys(modifier.contexts).filter((c) => c !== modifier.default),
    ],
  ]),
) as Record<'brand' | 'density' | 'motion' | 'theme', string[]>

export const DEFAULT_INPUT = Object.fromEntries(
  Object.entries(resolverSource.modifiers).map(([name, m]) => [
    name,
    m.default,
  ]),
) as Record<'brand' | 'density' | 'motion' | 'theme', string>

/** Token IDs owned by each set and modifier. */
export const owners = {
  ...Object.fromEntries(
    Object.entries(resolverSource.sets).map(([name, set]) => [
      name,
      idsOf(set.sources),
    ]),
  ),
  ...Object.fromEntries(
    Object.entries(resolverSource.modifiers).map(([name, m]) => [
      name,
      idsOf(Object.values(m.contexts).flat()),
    ]),
  ),
} as Record<
  | 'foundation'
  | 'semantic'
  | 'components'
  | 'brand'
  | 'density'
  | 'motion'
  | 'theme',
  string[]
>

/** Token IDs of each context of a modifier, to check they all define the same tokens. */
export function contextIds(modifier: string): Record<string, string[]> {
  const m = resolverSource.modifiers[modifier]
  if (!m) return {}
  return Object.fromEntries(
    Object.entries(m.contexts).map(([context, refs]) => [context, idsOf(refs)]),
  )
}

/** Every source file referenced by the resolver. */
export const referencedFiles = [
  ...Object.values(resolverSource.sets).flatMap((s) => s.sources),
  ...Object.values(resolverSource.modifiers).flatMap((m) =>
    Object.values(m.contexts).flat(),
  ),
].map((ref) => ref.$ref)
