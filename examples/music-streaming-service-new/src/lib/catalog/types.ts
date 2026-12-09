/**
 * The catalog as the app shows it: albums, playlists, artists and their
 * tracks, from the Deezer API (`./server`). Shared by the pages and the
 * islands.
 */

export type CollectionType = 'album' | 'playlist'

/** What has a page and plays: a collection, or an artist (its top tracks). */
export type MediaType = CollectionType | 'artist'

export interface CollectionTrack {
  id: string
  title: string
  artist: string
  artistId: string
  /** Album it comes from (a playlist mixes several). */
  album: string
  albumId: string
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
  /** The artist of an album, for its page. */
  artistId?: string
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

/** An album, a playlist or an artist on a shelf or in the library. */
export interface CollectionSummary {
  id: string
  type: MediaType
  title: string
  /** Artist of an album (or its year, on its artist's page), curator of a playlist; none for an artist. */
  description: string
  cover: string
}

/** Length in whole minutes. */
export const minutes = (seconds: number) => Math.round(seconds / 60)

/** What the search field shows: a few results of each kind. */
export interface SearchResults {
  tracks: CollectionTrack[]
  artists: CollectionSummary[]
  albums: CollectionSummary[]
  playlists: CollectionSummary[]
}

/** The page of an artist. */
export interface ArtistPage {
  id: string
  name: string
  picture: string
  fans: number
  albumCount: number
  /** Its most played tracks. */
  top: CollectionTrack[]
  /** Its albums, then its singles and EPs, the latest first. */
  albums: CollectionSummary[]
  singles: CollectionSummary[]
  related: CollectionSummary[]
}

/** The page of a track: the track, then the rest of its album. */
export interface TrackPage {
  track: CollectionTrack
  upNext: CollectionTrack[]
  /** Its album (`album/{id}`). */
  source: string
}
