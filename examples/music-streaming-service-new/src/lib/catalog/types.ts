/**
 * The catalog as the app shows it: albums, playlists and their tracks, from
 * the Deezer API (`./server`). Shared by the pages and the islands.
 */

export type CollectionType = 'album' | 'playlist'

export interface CollectionTrack {
  id: string
  title: string
  artist: string
  /** Album it comes from (a playlist mixes several). */
  album: string
  /** Cover of its album. */
  cover: string
  /** In seconds. */
  duration: number
  /** A 30-second extract (empty when the track has none). */
  src: string
}

export interface Collection {
  id: string
  type: CollectionType
  title: string
  /** Artist of an album, curator of a playlist. */
  artist: string
  cover: string
  year: number
  /** Paragraphs (playlists; albums have none). */
  description: string[]
  /** Record label (albums). */
  label?: string
  /** Release date (albums) or creation date (playlists), ISO. */
  date: string
  /** Every track, even those not loaded. */
  trackCount: number
  /** Length of every track, in seconds. */
  duration: number
  /** The tracks loaded: the first page of a long playlist. */
  tracks: CollectionTrack[]
}

/** An album or a playlist on a shelf or in the library. */
export interface CollectionSummary {
  id: string
  type: CollectionType
  title: string
  /** Artist of an album, curator of a playlist. */
  description: string
  cover: string
}

/** Length in whole minutes. */
export const minutes = (seconds: number) => Math.round(seconds / 60)

/** What the search field shows: a few results of each kind. */
export interface SearchResults {
  tracks: CollectionTrack[]
  albums: CollectionSummary[]
  playlists: CollectionSummary[]
}

/** The page of a track: the track, then the rest of its album. */
export interface TrackPage {
  track: CollectionTrack
  upNext: CollectionTrack[]
  /** Its album (`album/{id}`). */
  source: string
}
