import { describe, expect, test } from 'bun:test'

import {
  clampTime,
  formatTime,
  inOrder,
  nextPosition,
  nextRepeat,
  previousPosition,
  shuffleOrder,
  upcoming,
} from './queue'

/** A deterministic `Math.random` stand-in. */
const sequence = (...values: number[]) => {
  let index = 0
  return () => values[index++ % values.length] as number
}

describe('nextRepeat', () => {
  test('cycles off, all, one', () => {
    expect(nextRepeat('off')).toBe('all')
    expect(nextRepeat('all')).toBe('one')
    expect(nextRepeat('one')).toBe('off')
  })
})

describe('shuffleOrder', () => {
  test('keeps every index once', () => {
    const order = shuffleOrder(6, undefined, sequence(0.3, 0.9, 0.1))
    expect([...order].sort()).toEqual(inOrder(6))
  })

  test('puts the first index first', () => {
    const order = shuffleOrder(5, 3, sequence(0.5))
    expect(order[0]).toBe(3)
    expect([...order].sort()).toEqual(inOrder(5))
  })

  test('ignores a first index out of the list', () => {
    expect(shuffleOrder(3, 7, sequence(0)).sort()).toEqual([0, 1, 2])
  })

  test('is random with Math.random', () => {
    expect(shuffleOrder(4).sort()).toEqual(inOrder(4))
  })
})

describe('upcoming', () => {
  test('lists the rest of the list', () => {
    expect(upcoming(4, 1, 'off')).toEqual([2, 3])
    expect(upcoming(4, 3, 'one')).toEqual([])
  })

  test('starts over when the list repeats', () => {
    expect(upcoming(4, 2, 'all')).toEqual([3, 0, 1])
  })
})

describe('nextPosition', () => {
  test('moves to the following position', () => {
    expect(nextPosition(3, 0, false)).toBe(1)
  })

  test('stops or wraps at the end', () => {
    expect(nextPosition(3, 2, false)).toBeUndefined()
    expect(nextPosition(3, 2, true)).toBe(0)
  })

  test('has nothing to play in an empty list', () => {
    expect(nextPosition(0, 0, true)).toBeUndefined()
  })
})

describe('previousPosition', () => {
  test('moves back, from the start to the end', () => {
    expect(previousPosition(3, 2)).toBe(1)
    expect(previousPosition(3, 0)).toBe(2)
    expect(previousPosition(0, 0)).toBe(0)
  })
})

describe('clampTime', () => {
  test('keeps a time within the track', () => {
    expect(clampTime(-4, 120)).toBe(0)
    expect(clampTime(60, 120)).toBe(60)
    expect(clampTime(500, 120)).toBe(120)
    expect(clampTime(10, -1)).toBe(0)
  })
})

describe('formatTime', () => {
  test('formats minutes and seconds', () => {
    expect(formatTime(0)).toBe('0:00')
    expect(formatTime(252.9)).toBe('4:12')
    expect(formatTime(-3)).toBe('0:00')
  })

  test('adds hours from an hour', () => {
    expect(formatTime(3725)).toBe('1:02:05')
  })
})
