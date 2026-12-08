import type { PlayerTrack } from '#/lib/player/state.svelte'

/** What can be played: the source of a queue. */
export type QueueType = 'album' | 'playlist' | 'radio' | 'track'

export const QUEUE_TYPES: readonly QueueType[] = [
  'album',
  'playlist',
  'radio',
  'track',
]

/** A track of the player: a 30-second Deezer preview. Plain data. */
export interface QueueTrack extends PlayerTrack {
  /** Deezer id, for the page of the track (`/track/:id`). */
  readonly trackId: number
  readonly title: string
  readonly artist: string
  readonly album: string
  /** Cover, 500 pixels. */
  readonly cover: string
  /** Cover, 250 pixels. */
  readonly thumbnail: string
  readonly src: string
}

/** A list to play, from `index`. */
export interface Queue {
  /** What it is (`album-302127`): the player tells apart its sources. */
  source: string
  tracks: QueueTrack[]
  index: number
}

/** URL of the queue of a source: `/api/queue/album/302127`. */
export const queueUrl = (type: QueueType, id: number | string) =>
  `/api/queue/${type}/${id}`
