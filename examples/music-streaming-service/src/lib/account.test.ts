import { describe, expect, test } from 'bun:test'

import { NOTIFICATIONS, parseRead, serializeRead } from './account'

describe('parseRead', () => {
  test('reads nothing from no cookie', () => {
    expect(parseRead(undefined)).toEqual([])
    expect(parseRead('')).toEqual([])
  })

  test('keeps known ids once, drops the others', () => {
    expect(parseRead('new-release,unknown,new-release')).toEqual([
      'new-release',
    ])
  })

  test('reads back what it serializes', () => {
    expect(parseRead(serializeRead(NOTIFICATIONS))).toEqual([...NOTIFICATIONS])
  })
})
