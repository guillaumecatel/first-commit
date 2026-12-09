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
  /** Its artist. */
  description: string
  /** The page of its artist. */
  artistId?: string
  cover: string
  /** URL of the audio. */
  src: string
}

export interface PlayerState {
  /** The track loaded, `null` until a play button is pressed. */
  current: Track | null
  /** What plays after it, in order. */
  queue: Track[]
  /** The album or playlist it plays from (`{type}/{id}`), if any. */
  source: string | null
  playing: boolean
  /** Opened in full, in a drawer over the whole viewport. */
  expanded: boolean
}

export const player = map<PlayerState>({
  current: null,
  queue: [],
  source: null,
  playing: false,
  expanded: false,
})

/**
 * Loads a track and plays it, then the tracks of `upNext`, from the album
 * or playlist `source` (`{type}/{id}`).
 */
export const play = (
  track: Track,
  upNext: Track[] = [],
  source: string | null = null,
) => {
  player.set({
    ...player.get(),
    current: track,
    queue: upNext,
    source,
    playing: true,
  })
}

/** Loads a track, paused, then the tracks of `upNext`: a page of a track. */
export const load = (
  track: Track,
  upNext: Track[] = [],
  source: string | null = null,
) => {
  player.set({
    ...player.get(),
    current: track,
    queue: upNext,
    source,
    playing: false,
  })
}

/** Plays the track `index` of the queue; those before it are skipped. */
export const skipTo = (index: number) => {
  const { queue, source } = player.get()
  const track = queue[index]
  if (track) play(track, queue.slice(index + 1), source)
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
