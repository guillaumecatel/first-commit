/**
 * The catalog from the Deezer API, on the server only (the API sends no
 * CORS headers): pages and server islands call it, the browser never does.
 * Every call goes through the memory cache.
 */
import { cached, MINUTE } from '#/lib/cache'
import {
  type Album,
  createClient,
  DeezerError,
  type Playlist,
  type Track,
} from '#/lib/deezer'

import type {
  Collection,
  CollectionSummary,
  CollectionTrack,
  CollectionType,
  SearchResults,
  TrackPage,
} from './types'

const deezer = createClient()

/** The previews are signed for a while: entries live a few minutes. */
const TTL = 10 * MINUTE

/** The albums and playlists the member saved: Deezer ids, made up. */
const LIBRARY: [CollectionType, string][] = [
  ['album', '302127'],
  ['album', '6575789'],
  ['playlist', '1109890291'],
  ['playlist', '1306931615'],
]

const toTrack = (track: Track): CollectionTrack => ({
  id: String(track.id),
  title: track.title,
  artist: track.artist.name,
  album: track.album.title,
  cover: track.album.cover_medium,
  duration: track.duration,
  src: track.preview,
})

const paragraphs = (text: string) =>
  text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)

const loadAlbum = async (id: number): Promise<Collection> => {
  const album = await deezer.album(id)
  return {
    id: String(album.id),
    type: 'album',
    title: album.title,
    artist: album.artist.name,
    cover: album.cover_xl,
    year: Number(album.release_date.slice(0, 4)),
    description: [],
    label: album.label,
    date: album.release_date,
    trackCount: album.nb_tracks,
    duration: album.duration,
    // The tracks of an album hold a simplified album, without its covers.
    tracks: album.tracks.data.map((track) => ({
      ...toTrack(track),
      album: album.title,
      cover: album.cover_medium,
    })),
  }
}

const loadPlaylist = async (id: number): Promise<Collection> => {
  const playlist = await deezer.playlist(id)
  const date = playlist.creation_date.slice(0, 10)
  return {
    id: String(playlist.id),
    type: 'playlist',
    title: playlist.title,
    artist: playlist.creator.name,
    cover: playlist.picture_xl,
    year: Number(date.slice(0, 4)),
    description: paragraphs(playlist.description),
    date,
    trackCount: playlist.nb_tracks,
    duration: playlist.duration,
    tracks: playlist.tracks.data.map(toTrack),
  }
}

/** An album or a playlist, or `null` when Deezer does not know its id. */
export const getCollection = async (
  type: CollectionType,
  id: string,
): Promise<Collection | null> => {
  const number = Number(id)
  if (!Number.isSafeInteger(number) || number <= 0) return null
  try {
    return await cached(`${type}:${id}`, TTL, () =>
      type === 'album' ? loadAlbum(number) : loadPlaylist(number),
    )
  } catch (error) {
    if (error instanceof DeezerError && error.notFound) return null
    throw error
  }
}

/**
 * A track, played within its album (the tracks after it), or `null` when
 * Deezer does not know its id.
 */
export const getTrack = async (id: string): Promise<TrackPage | null> => {
  const number = Number(id)
  if (!Number.isSafeInteger(number) || number <= 0) return null
  let track: Track
  try {
    track = await cached(`track:${id}`, TTL, () => deezer.track(number))
  } catch (error) {
    if (error instanceof DeezerError && error.notFound) return null
    throw error
  }
  const source = `album/${track.album.id}`
  const album = await getCollection('album', String(track.album.id))
  const index = album?.tracks.findIndex((item) => item.id === id) ?? -1
  if (!album || index < 0) {
    return {
      track: { ...toTrack(track), cover: track.album.cover_xl },
      upNext: [],
      source,
    }
  }
  const current = album.tracks[index] as CollectionTrack
  return {
    // The album page's cover, large enough for the opened player.
    track: { ...current, cover: album.cover },
    upNext: album.tracks.slice(index + 1),
    source,
  }
}

const albumSummary = (album: Album): CollectionSummary => ({
  id: String(album.id),
  type: 'album',
  title: album.title,
  description: album.artist?.name ?? '',
  cover: album.cover_medium,
})

const playlistSummary = (playlist: Playlist): CollectionSummary => ({
  id: String(playlist.id),
  type: 'playlist',
  title: playlist.title,
  description: playlist.user.name,
  cover: playlist.picture_medium,
})

/** The shelves of the home page. */
export type Shelf = 'top-albums' | 'top-playlists' | 'selection'

export const getShelf = (shelf: Shelf, limit = 12) =>
  cached(`shelf:${shelf}:${limit}`, TTL, async () => {
    if (shelf === 'top-playlists') {
      const page = await deezer.chartPlaylists(0, { limit })
      return page.data.map(playlistSummary)
    }
    const page =
      shelf === 'top-albums'
        ? await deezer.chartAlbums(0, { limit })
        : await deezer.selection(0)
    return page.data.slice(0, limit).map(albumSummary)
  })

/** The library of the member, for the sidebar. */
export const getLibrary = async (): Promise<Collection[]> => {
  const collections = await Promise.all(
    LIBRARY.map(([type, id]) => getCollection(type, id)),
  )
  return collections.filter((collection) => collection !== null)
}

/** The longest query sent to Deezer. */
export const MAX_QUERY_LENGTH = 100

/** A few tracks, albums and playlists matching a query (3 calls). */
export const search = (query: string, limit = 4): Promise<SearchResults> => {
  const q = query.trim().slice(0, MAX_QUERY_LENGTH)
  return cached(`search:${q.toLowerCase()}:${limit}`, TTL, async () => {
    const [tracks, albums, playlists] = await Promise.all([
      deezer.searchTracks(q, { limit }),
      deezer.searchAlbums(q, { limit }),
      deezer.searchPlaylists(q, { limit }),
    ])
    return {
      tracks: tracks.data.map(toTrack),
      albums: albums.data.map(albumSummary),
      playlists: playlists.data.map(playlistSummary),
    }
  })
}
