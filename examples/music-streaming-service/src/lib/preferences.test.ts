import { describe, expect, test } from 'bun:test'

import {
  DEFAULT_PREFERENCES,
  parsePreferences,
  preferenceAttributes,
  serializePreferences,
} from './preferences'

describe('preferences', () => {
  test('no cookie: the defaults', () => {
    expect(parsePreferences(undefined)).toEqual(DEFAULT_PREFERENCES)
  })

  test('round trip, only what differs is written', () => {
    const preferences = {
      ...DEFAULT_PREFERENCES,
      theme: 'dark',
      density: 'compact',
    } as const
    expect(serializePreferences(preferences)).toBe('theme:dark,density:compact')
    expect(parsePreferences(serializePreferences(preferences))).toEqual(
      preferences,
    )
    expect(serializePreferences(DEFAULT_PREFERENCES)).toBe('')
  })

  test('drops unknown names and values', () => {
    expect(parsePreferences('theme:pink,size:xl,brand:alt,motion')).toEqual({
      ...DEFAULT_PREFERENCES,
      brand: 'alt',
    })
  })

  test('the defaults set no attribute', () => {
    expect(preferenceAttributes(DEFAULT_PREFERENCES)).toEqual({
      'data-theme': undefined,
      'data-density': undefined,
      'data-brand': undefined,
      'data-motion': undefined,
    })
    expect(
      preferenceAttributes({ ...DEFAULT_PREFERENCES, motion: 'reduced' })[
        'data-motion'
      ],
    ).toBe('reduced')
  })
})
