/**
 * The player of the app, shared by every island: the play buttons of the
 * cards and the player bar hydrate separately, so a Svelte context cannot
 * reach them all, but they import the same store from the bundle. The client
 * router keeps the module from page to page.
 *
 * Read it in a Svelte component with `$player` (a Nano Stores store follows
 * Svelte's store contract); change it only through the actions below, and
 * only in the browser: on the server, the module is shared by every request.
 */
import { map } from 'nanostores'

export interface Track {
  id: string
  title: string
  description: string
  cover: string
  /** URL of the audio. */
  src: string
}

export interface PlayerState {
  /** The track loaded, `null` until a play button is pressed. */
  current: Track | null
  /** What plays after it, in order. */
  queue: Track[]
  playing: boolean
  /** Opened in full, in a drawer over the whole viewport. */
  expanded: boolean
}

export const player = map<PlayerState>({
  current: null,
  queue: [],
  playing: false,
  expanded: false,
})

/** Loads a track and plays it, then the tracks of `upNext`. */
export const play = (track: Track, upNext: Track[] = []) => {
  player.set({ ...player.get(), current: track, queue: upNext, playing: true })
}

/** Plays the track `index` of the queue; those before it are skipped. */
export const skipTo = (index: number) => {
  const { queue } = player.get()
  const track = queue[index]
  if (track) play(track, queue.slice(index + 1))
}

/** The track ended: the next one plays, or the player stops. */
export const next = () => {
  if (player.get().queue.length > 0) skipTo(0)
  else player.setKey('playing', false)
}

export const togglePlaying = () => {
  player.setKey('playing', !player.get().playing)
}

/** Follows the audio, paused or played by its own controls. */
export const setPlaying = (playing: boolean) => {
  if (player.get().playing !== playing) player.setKey('playing', playing)
}

/** Opens the player in full, or closes it. */
export const setExpanded = (expanded: boolean) => {
  player.setKey('expanded', expanded)
}
