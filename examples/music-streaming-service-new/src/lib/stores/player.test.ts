import { beforeEach, describe, expect, test } from 'bun:test'

import { play, player, setExpanded, setPlaying, togglePlaying } from './player'

const TRACK = {
  id: 'night-drive',
  title: 'Night Drive',
  description: 'Tonal',
  cover: '/night-drive.jpg',
  src: '/night-drive.webm',
}

describe('player store', () => {
  beforeEach(() => {
    player.set({ current: null, playing: false, expanded: false })
  })

  test('play loads the track and plays it', () => {
    play(TRACK)
    expect(player.get()).toEqual({
      current: TRACK,
      playing: true,
      expanded: false,
    })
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
