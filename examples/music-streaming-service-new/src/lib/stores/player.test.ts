import { beforeEach, describe, expect, test } from 'bun:test'

import {
  load,
  next,
  play,
  player,
  setExpanded,
  setPlaying,
  skipTo,
  togglePlaying,
} from './player'

const TRACK = {
  id: 'night-drive',
  title: 'Night Drive',
  description: 'Tonal',
  cover: '/night-drive.jpg',
  src: '/night-drive.webm',
}

describe('player store', () => {
  beforeEach(() => {
    player.set({
      current: null,
      queue: [],
      source: null,
      playing: false,
      expanded: false,
    })
  })

  test('play loads the track and plays it', () => {
    play(TRACK)
    expect(player.get()).toEqual({
      current: TRACK,
      queue: [],
      source: null,
      playing: true,
      expanded: false,
    })
  })

  test('the source follows the queue, and a new play replaces it', () => {
    play(TRACK, [{ ...TRACK, id: 'b' }], 'album/1')
    next()
    expect(player.get().source).toBe('album/1')
    play(TRACK)
    expect(player.get().source).toBeNull()
  })

  test('load loads the track and its queue, paused', () => {
    const upNext = [{ ...TRACK, id: 'b' }]
    play({ ...TRACK, id: 'a' })
    load(TRACK, upNext)
    expect(player.get()).toMatchObject({
      current: TRACK,
      queue: upNext,
      playing: false,
    })
  })

  test('next plays the queue in order, then stops', () => {
    const [a, b] = [
      { ...TRACK, id: 'a' },
      { ...TRACK, id: 'b' },
    ]
    play(TRACK, [a, b])
    next()
    expect(player.get().current).toEqual(a)
    expect(player.get().queue).toEqual([b])
    next()
    next()
    expect(player.get()).toMatchObject({
      current: b,
      queue: [],
      playing: false,
    })
  })

  test('skipTo plays a track of the queue and drops those before it', () => {
    const [a, b, c] = ['a', 'b', 'c'].map((id) => ({ ...TRACK, id }))
    play(TRACK, [a, b, c] as (typeof TRACK)[])
    skipTo(1)
    expect(player.get()).toMatchObject({ current: b, queue: [c] })
  })

  test('togglePlaying pauses and resumes', () => {
    play(TRACK)
    togglePlaying()
    expect(player.get().playing).toBe(false)
    togglePlaying()
    expect(player.get().playing).toBe(true)
  })

  test('setPlaying follows the audio, and notifies only on a change', () => {
    play(TRACK)
    const seen: boolean[] = []
    const unsubscribe = player.listen((state) => seen.push(state.playing))
    setPlaying(true)
    setPlaying(false)
    setPlaying(false)
    unsubscribe()
    expect(seen).toEqual([false])
  })

  test('setExpanded opens and closes the player, and notifies', () => {
    const seen: boolean[] = []
    const unsubscribe = player.listen((state) => seen.push(state.expanded))
    setExpanded(true)
    setExpanded(false)
    unsubscribe()
    expect(seen).toEqual([true, false])
  })
})
