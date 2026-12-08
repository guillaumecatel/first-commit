/**
 * State of the app. Islands hydrate separately, so a Svelte context cannot
 * reach them all: each island imports these instances, and the bundle shares
 * the module, so every island sees the same player and library. The client
 * router (`<ClientRouter />`) keeps the module alive from page to page.
 */
import { DEFAULT_LIKED, DEFAULT_SAVED } from '../data/catalog'
import { Library } from './library.svelte'
import { PlayerState } from './player/state.svelte'
import type { QueueTrack } from './queue/types'
import { Ui } from './ui.svelte'

/**
 * The player: Deezer previews, loaded by the play buttons
 * (`/api/queue/…`). Only the browser fills it: on the server, this module
 * is shared by every request.
 */
export const player = new PlayerState<QueueTrack>({ volume: 0.7 })
export const library = new Library({
  saved: DEFAULT_SAVED,
  liked: DEFAULT_LIKED,
})
export const ui = new Ui()
