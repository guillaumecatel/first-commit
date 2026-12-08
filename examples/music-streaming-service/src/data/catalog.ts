/**
 * Catalog of Tonal, a fictional streaming service: every artist, album,
 * playlist and track below is made up. Tracks have no audio files yet.
 */
import type { PlayerTrack } from '../lib/player/state.svelte'
import { localizeHref } from '../messages/runtime'

export const APP = { name: 'Tonal' } as const

/** The member signed in: made up, like the catalog. */
export const MEMBER = {
  name: 'Alex Martin',
  initials: 'AM',
  plan: 'Premium',
} as const

export type Section = 'home' | 'search' | 'library'

/** Sections of the navigation. */
export const NAVIGATION: { id: Section; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'search', label: 'Search', href: '/search' },
  { id: 'library', label: 'Library', href: '/library' },
]

export type ArtworkKind =
  | 'orbit'
  | 'grid'
  | 'bars'
  | 'arcs'
  | 'waves'
  | 'sphere'

export interface Track extends PlayerTrack {
  title: string
  artist: string
  plays: number
  /** The album it comes from. */
  album: string
}

export interface Collection {
  id: string
  type: 'album' | 'playlist'
  title: string
  /** Artist of an album, curator of a playlist. */
  artist: string
  year: number
  description?: string
  seed: number
  kind: ArtworkKind
  /** Dark ink on light paper, or the reverse. */
  inverted?: boolean
  tracks: Track[]
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

type Entry = [title: string, artist: string, plays: number, duration: number]

/** Tracks are the same song wherever they appear: their id is title + artist. */
const tracks = (album: string, entries: Entry[]): Track[] =>
  entries.map(([title, artist, plays, duration]) => ({
    id: slug(`${title} ${artist}`),
    title,
    artist,
    plays,
    duration,
    album,
  }))

const ALBUMS: Collection[] = [
  {
    id: 'low-tides',
    type: 'album',
    title: 'Low Tides',
    artist: 'Mira Aalto',
    year: 2026,
    seed: 21,
    kind: 'orbit',
    tracks: tracks('low-tides', [
      ['Undertow', 'Mira Aalto', 1204331, 252],
      ['Salt Glass', 'Mira Aalto', 984112, 218],
      ['Harbour Lights', 'Mira Aalto, Oren Vale', 2310874, 301],
      ['Ebb', 'Mira Aalto', 412908, 96],
      ['Grey Water', 'Mira Aalto', 701455, 264],
      ['Lantern', 'Mira Aalto', 558021, 233],
      ['Slow Current', 'Mira Aalto, Ines Kaur', 1890223, 287],
      ['Moorings', 'Mira Aalto', 330617, 205],
      ['Low Tides', 'Mira Aalto', 2954101, 342],
    ]),
  },
  {
    id: 'glass-hours',
    type: 'album',
    title: 'Glass Hours',
    artist: 'Oren Vale',
    year: 2025,
    seed: 44,
    kind: 'arcs',
    inverted: true,
    tracks: tracks('glass-hours', [
      ['Prism', 'Oren Vale', 803221, 231],
      ['Daylight Room', 'Oren Vale', 512044, 274],
      ['Afterimage', 'Oren Vale', 1402312, 198],
      ['Clear Weather', 'Oren Vale', 288190, 316],
      ['Glass Hours', 'Oren Vale', 941877, 402],
    ]),
  },
  {
    id: 'field-notes',
    type: 'album',
    title: 'Field Notes',
    artist: 'Ines Kaur',
    year: 2024,
    seed: 63,
    kind: 'bars',
    tracks: tracks('field-notes', [
      ['Birch', 'Ines Kaur', 221873, 187],
      ['Low Sun', 'Ines Kaur', 640102, 255],
      ['Path to the Lake', 'Ines Kaur', 1121001, 299],
      ['Moss', 'Ines Kaur', 98012, 142],
      ['Evening Field', 'Ines Kaur', 455320, 268],
      ['Last Light', 'Ines Kaur', 732118, 331],
    ]),
  },
  {
    id: 'neon-rain',
    type: 'album',
    title: 'Neon Rain',
    artist: 'Kaito Mori',
    year: 2025,
    seed: 12,
    kind: 'grid',
    inverted: true,
    tracks: tracks('neon-rain', [
      ['Neon Rain', 'Kaito Mori', 2088410, 223],
      ['Shibuya 4am', 'Kaito Mori', 990120, 247],
      ['Wet Asphalt', 'Kaito Mori', 610334, 201],
      ['Signal Lost', 'Kaito Mori', 402871, 276],
    ]),
  },
  {
    id: 'overpass',
    type: 'album',
    title: 'Overpass',
    artist: 'Lumen',
    year: 2023,
    seed: 37,
    kind: 'waves',
    tracks: tracks('overpass', [
      ['Overpass', 'Lumen', 377210, 245],
      ['Sodium Lights', 'Lumen', 210554, 262],
      ['Interchange', 'Lumen', 133908, 298],
    ]),
  },
  {
    id: 'steam',
    type: 'album',
    title: 'Steam',
    artist: 'Anouk Bel',
    year: 2026,
    seed: 5,
    kind: 'sphere',
    tracks: tracks('steam', [
      ['Steam', 'Anouk Bel', 156220, 206],
      ['Kettle Song', 'Anouk Bel', 88410, 179],
      ['Window Fog', 'Anouk Bel', 120933, 231],
    ]),
  },
]

const song = (album: string, title: string): Track => {
  const found = ALBUMS.find((item) => item.id === album)?.tracks.find(
    (item) => item.title === title,
  )
  if (!found) throw new Error(`No track ${title} in ${album}`)
  return found
}

const PLAYLISTS: Collection[] = [
  {
    id: 'night-drive',
    type: 'playlist',
    title: 'Night Drive',
    artist: APP.name,
    year: 2026,
    description: 'City lights, empty roads, slow synths.',
    seed: 3,
    kind: 'waves',
    inverted: true,
    tracks: [
      song('glass-hours', 'Afterimage'),
      song('low-tides', 'Undertow'),
      song('neon-rain', 'Neon Rain'),
      song('field-notes', 'Last Light'),
      song('overpass', 'Overpass'),
      song('neon-rain', 'Shibuya 4am'),
      song('overpass', 'Sodium Lights'),
    ],
  },
  {
    id: 'slow-mornings',
    type: 'playlist',
    title: 'Slow Mornings',
    artist: APP.name,
    year: 2026,
    description: 'Coffee, sunlight and soft piano.',
    seed: 8,
    kind: 'sphere',
    tracks: [
      song('field-notes', 'Birch'),
      song('glass-hours', 'Daylight Room'),
      song('low-tides', 'Salt Glass'),
      song('steam', 'Steam'),
      song('steam', 'Window Fog'),
    ],
  },
  {
    id: 'deep-focus',
    type: 'playlist',
    title: 'Deep Focus',
    artist: APP.name,
    year: 2026,
    description: 'Long tracks without words, to get things done.',
    seed: 91,
    kind: 'grid',
    tracks: [
      song('low-tides', 'Slow Current'),
      song('glass-hours', 'Glass Hours'),
      song('field-notes', 'Path to the Lake'),
      song('overpass', 'Interchange'),
      song('low-tides', 'Low Tides'),
    ],
  },
]

export const COLLECTIONS: Collection[] = [...ALBUMS, ...PLAYLISTS]
export { ALBUMS, PLAYLISTS }

/** Every track of the catalog, once. */
export const TRACKS: Track[] = ALBUMS.flatMap((album) => album.tracks)

export const findCollection = (id: string): Collection | undefined =>
  COLLECTIONS.find((collection) => collection.id === id)

export const collectionHref = (id: string) => localizeHref(`/collections/${id}`)

export const findTrack = (id: string): Track | undefined =>
  TRACKS.find((track) => track.id === id)

/** Page of a track: the player in full when it is the one playing. */
export const trackHref = (id: string) => localizeHref(`/tracks/${id}`)

export const coverSrc = (id: string) => `/covers/${id}.svg`

/** Length of a collection, in minutes. */
export const minutes = (collection: Collection): number =>
  Math.round(
    collection.tracks.reduce((sum, item) => sum + item.duration, 0) / 60,
  )

export const typeLabel = (collection: Collection) =>
  collection.type === 'album' ? 'Album' : 'Playlist'

/** “Album · Mira Aalto”, “Playlist · 5 tracks”. */
export const subtitle = (collection: Collection) =>
  `${typeLabel(collection)} · ${
    collection.type === 'album'
      ? collection.artist
      : `${collection.tracks.length} tracks`
  }`

/** Saved to the library and liked tracks of a first visit. */
export const DEFAULT_SAVED = [
  'low-tides',
  'night-drive',
  'slow-mornings',
  'field-notes',
]
export const DEFAULT_LIKED = [
  song('low-tides', 'Harbour Lights').id,
  song('low-tides', 'Slow Current').id,
  song('glass-hours', 'Afterimage').id,
]

const matches = (needle: string, ...texts: string[]) =>
  texts.some((text) => text.toLocaleLowerCase().includes(needle))

/** Collections and tracks whose title or artist contain the query. */
export function search(query: string, limit = 8) {
  const needle = query.trim().toLocaleLowerCase()
  if (!needle) return null
  return {
    collections: COLLECTIONS.filter((collection) =>
      matches(needle, collection.title, collection.artist),
    ),
    tracks: TRACKS.filter((track) =>
      matches(needle, track.title, track.artist),
    ).slice(0, limit),
  }
}

const number = new Intl.NumberFormat('en')
export const formatNumber = (value: number) => number.format(value)
