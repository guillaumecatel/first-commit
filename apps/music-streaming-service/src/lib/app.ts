/**
 * State of the app. Islands hydrate separately, so a Svelte context cannot
 * reach them all: each island imports these instances, and the bundle shares
 * the module, so every island sees the same player and library. The client
 * router (`<ClientRouter />`) keeps the module alive from page to page.
 */

import { AudioPlayerState } from '@first-commit/components/patterns/audio-player'
import {
  DEFAULT_LIKED,
  DEFAULT_SAVED,
  findCollection,
  type Track,
} from '../data/catalog'
import { Library } from './library.svelte'
import { Ui } from './ui.svelte'

export const player = new AudioPlayerState<Track>({ volume: 0.7 })
export const library = new Library({
  saved: DEFAULT_SAVED,
  liked: DEFAULT_LIKED,
})
export const ui = new Ui()

const first = findCollection('low-tides')
if (first) player.load(first.tracks, { source: first.id })
