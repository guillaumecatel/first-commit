/**
 * The preferences of the member: the modifiers of the design system (theme,
 * density, brand, motion), kept in a cookie (`preferences`), so the server
 * sets them on `<html>` (`data-theme`…) and the page shows in them at once.
 * The settings page changes them.
 *
 * `system` (theme, motion) sets no attribute: the tokens follow the
 * system's preferences (`prefers-color-scheme`, `prefers-reduced-motion`).
 */
export const PREFERENCES_COOKIE = 'preferences'

/** A year, in seconds. */
export const MAX_AGE = 60 * 60 * 24 * 365

export const THEMES = ['system', 'light', 'dark', 'high-contrast'] as const
export const DENSITIES = ['comfortable', 'compact'] as const
export const BRANDS = ['default', 'alt'] as const
export const MOTIONS = ['system', 'reduced'] as const

export interface Preferences {
  theme: (typeof THEMES)[number]
  density: (typeof DENSITIES)[number]
  brand: (typeof BRANDS)[number]
  motion: (typeof MOTIONS)[number]
}

export const DEFAULT_PREFERENCES: Preferences = {
  theme: 'system',
  density: 'comfortable',
  brand: 'default',
  motion: 'system',
}

const CHOICES: { [K in keyof Preferences]: readonly Preferences[K][] } = {
  theme: THEMES,
  density: DENSITIES,
  brand: BRANDS,
  motion: MOTIONS,
}

const isKey = (key: string): key is keyof Preferences => key in CHOICES

/** `theme:dark,density:compact`: unknown names and values are dropped. */
export const parsePreferences = (value: string | undefined): Preferences => {
  const preferences = { ...DEFAULT_PREFERENCES }
  for (const part of decodeURIComponent(value ?? '').split(',')) {
    const [key = '', choice = ''] = part.split(':')
    if (!isKey(key)) continue
    const choices: readonly string[] = CHOICES[key]
    if (choices.includes(choice)) {
      Object.assign(preferences, { [key]: choice })
    }
  }
  return preferences
}

/** Only what differs from the defaults. */
export const serializePreferences = (preferences: Preferences) =>
  (Object.keys(CHOICES) as (keyof Preferences)[])
    .filter((key) => preferences[key] !== DEFAULT_PREFERENCES[key])
    .map((key) => `${key}:${preferences[key]}`)
    .join(',')

/**
 * The attributes of `<html>`: none for a default, so the tokens' own
 * defaults apply (and `system` follows the system).
 */
export const preferenceAttributes = (
  preferences: Preferences,
): Record<`data-${keyof Preferences}`, string | undefined> => ({
  'data-theme': preferences.theme === 'system' ? undefined : preferences.theme,
  'data-density':
    preferences.density === 'comfortable' ? undefined : preferences.density,
  'data-brand': preferences.brand === 'default' ? undefined : preferences.brand,
  'data-motion':
    preferences.motion === 'system' ? undefined : preferences.motion,
})

/** The preferences of the request's cookie (`Astro.cookies`). */
export const readPreferences = (cookies: {
  get(name: string): { value: string } | undefined
}) => parsePreferences(cookies.get(PREFERENCES_COOKIE)?.value)
