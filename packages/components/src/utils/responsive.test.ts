import { describe, expect, test } from 'bun:test'

import { type ResponsiveClasses, responsive } from './responsive'

const classes: ResponsiveClasses<'a' | 'b'> = {
  base: { a: 'x-a', b: 'x-b' },
  sm: { a: 'sm:x-a', b: 'sm:x-b' },
  md: { a: 'md:x-a', b: 'md:x-b' },
  lg: { a: 'lg:x-a', b: 'lg:x-b' },
  xl: { a: 'xl:x-a', b: 'xl:x-b' },
  '2xl': { a: '2xl:x-a', b: '2xl:x-b' },
}

describe('responsive', () => {
  test('resolves a single value at the base', () => {
    expect(responsive('b', classes)).toBe('x-b')
  })

  test('resolves one class per breakpoint, in order', () => {
    expect(responsive({ lg: 'b', base: 'a', sm: 'b' }, classes)).toBe(
      'x-a sm:x-b lg:x-b',
    )
  })

  test('uses the fallback without a base value', () => {
    expect(responsive(undefined, classes, 'a')).toBe('x-a')
    expect(responsive({ md: 'b' }, classes, 'a')).toBe('x-a md:x-b')
  })

  test('returns nothing without a value nor a fallback', () => {
    expect(responsive(undefined, classes)).toBe('')
    expect(responsive({ md: 'b' }, classes)).toBe('md:x-b')
  })
})
