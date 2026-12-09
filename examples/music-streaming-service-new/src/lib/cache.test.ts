import { beforeEach, describe, expect, test } from 'bun:test'

import { cached, clearCache } from './cache'

describe('cached', () => {
  beforeEach(clearCache)

  test('loads a key once while it lives', async () => {
    let calls = 0
    const load = async () => ++calls
    expect(await cached('a', 1000, load)).toBe(1)
    expect(await cached('a', 1000, load)).toBe(1)
    expect(await cached('b', 1000, load)).toBe(2)
  })

  test('loads it again once expired', async () => {
    let calls = 0
    const load = async () => ++calls
    await cached('a', 0, load)
    expect(await cached('a', 0, load)).toBe(2)
  })

  test('does not keep a failure', async () => {
    const failing = cached('a', 1000, async () => {
      throw new Error('down')
    })
    await expect(failing).rejects.toThrow('down')
    expect(await cached('a', 1000, async () => 'up')).toBe('up')
  })
})
