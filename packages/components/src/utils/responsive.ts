/**
 * Responsive props: a value, or one value per breakpoint, mobile first
 * (`{ base: 'display', md: 'display-lg' }`). Breakpoints are the
 * `breakpoint.*` tokens.
 *
 * Tailwind only generates the classes it finds written out in full in the
 * sources, so a component lists every class of every breakpoint in its
 * `styles.ts` (a `ResponsiveClasses` map) instead of building them.
 */

export const BREAKPOINTS = ['sm', 'md', 'lg', 'xl', '2xl'] as const

export type Breakpoint = (typeof BREAKPOINTS)[number]

/** A value, or one value per breakpoint from the smallest screen up. */
export type Responsive<T extends string> =
  | T
  | ({ base?: T } & { [B in Breakpoint]?: T })

/** The class of each value, at the base and at each breakpoint. */
export type ResponsiveClasses<T extends string> = Record<
  'base' | Breakpoint,
  Record<T, string>
>

/**
 * Classes of a responsive value. `fallback` stands for the base value when the
 * value is missing or has no `base`.
 */
export function responsive<T extends string>(
  value: Responsive<T> | undefined,
  classes: ResponsiveClasses<T>,
  fallback?: T,
): string {
  const values: Partial<Record<'base' | Breakpoint, T>> =
    typeof value === 'object' ? value : { base: value }
  const base = values.base ?? fallback
  return [
    base === undefined ? undefined : classes.base[base],
    ...BREAKPOINTS.map((breakpoint) => {
      const at = values[breakpoint]
      return at === undefined ? undefined : classes[breakpoint][at]
    }),
  ]
    .filter(Boolean)
    .join(' ')
}
