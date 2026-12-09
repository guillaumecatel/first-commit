import type { Track } from '#/lib/stores/player'

export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms))

export type ItemType = 'album' | 'playlist' | 'track'

/** Cover of an item, the same on its card and on its page. */
export const coverOf = (type: ItemType, id: string) =>
  `https://picsum.photos/seed/${type}-${id}/400`

/** The catalog has no audio yet: every track plays the same sample. */
export const DEMO_AUDIO = '/media/sample-audio.webm'

export const generateItems = async (
  config: { type: ItemType; count: number },
  delay = 250,
) => {
  await sleep(delay)
  return Array.from({ length: config.count }, (_, i) => ({
    id: String(i + 1),
    title: `${config.type} ${i + 1}`,
    description: `Description`,
    type: config.type,
  }))
}

/**
 * Random numbers drawn from a seed (mulberry32): a page generated twice from
 * the same id is the same page.
 */
const seeded = (seed: string) => {
  let state = [...seed].reduce(
    (hash, char) => Math.imul(hash ^ char.charCodeAt(0), 16777619),
    2166136261,
  )
  const next = () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const between = (min: number, max: number) =>
    min + Math.floor(next() * (max - min + 1))
  const pick = <T>(items: readonly T[]) =>
    items[between(0, items.length - 1)] as T
  return { between, pick }
}

const ARTISTS = [
  'Lena Vauclair',
  'The Quiet Hours',
  'Noor Haddad',
  'Paper Satellites',
  'Milo Arendt',
  'Salt & Static',
] as const

const WORDS = [
  'Night',
  'Drive',
  'Glass',
  'Bells',
  'Harbor',
  'Low',
  'Hum',
  'Neon',
  'Tide',
  'Signal',
  'Velvet',
  'Echo',
] as const

const LABELS = ['Tonal Records', 'Low Light', 'Northbound Sound'] as const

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
}

export interface Collection {
  id: string
  type: 'album' | 'playlist'
  title: string
  /** Artist of an album, curator of a playlist. */
  artist: string
  cover: string
  year: number
  /** Paragraphs. */
  description: string[]
  /** Record label (albums). */
  label?: string
  /** Release date, ISO (albums), or last update (playlists). */
  date: string
  tracks: CollectionTrack[]
}

/** An album or a playlist and its tracks, the same for an id. */
export const collectionOf = (config: {
  type: Collection['type']
  id: string
}): Collection => {
  const { type, id } = config
  const random = seeded(`${type}-${id}`)
  const title = `${type} ${id}`
  const artist = type === 'album' ? random.pick(ARTISTS) : 'Tonal'
  const year = random.between(2014, 2026)
  const date = `${year}-${String(random.between(1, 12)).padStart(2, '0')}-${String(random.between(1, 28)).padStart(2, '0')}`

  const tracks = Array.from(
    { length: random.between(8, 16) },
    (_, i): CollectionTrack => {
      const album =
        type === 'album' ? title : `${random.pick(WORDS)} ${random.pick(WORDS)}`
      return {
        id: `${type}-${id}-${i + 1}`,
        title: `${random.pick(WORDS)} ${random.pick(WORDS)}`,
        artist: type === 'album' ? artist : random.pick(ARTISTS),
        album,
        cover:
          type === 'album'
            ? coverOf(type, id)
            : coverOf('album', album.toLowerCase().replace(' ', '-')),
        duration: random.between(120, 330),
      }
    },
  )

  return {
    id,
    type,
    title,
    artist,
    cover: coverOf(type, id),
    year,
    date,
    label: type === 'album' ? random.pick(LABELS) : undefined,
    description:
      type === 'album'
        ? [
            `${title} is the ${random.pick(['third', 'fourth', 'debut'])} record of ${artist}, written over a winter between two tours and recorded live in a single room.`,
            'Warm synthesizers meet brushed drums and a voice kept close to the microphone: songs about leaving, night trains and the light of cities seen from afar.',
            'The album was mixed on tape and mastered for a quiet listen, end to end, headphones on.',
          ]
        : [
            `${title} gathers the tracks of the moment, picked by the Tonal editors and updated every Friday.`,
            'Slow mornings, long drives, late evenings: a steady flow of new artists next to the ones you already love.',
            'Save it to your library to find the new tracks each week.',
          ],
    tracks,
  }
}

/** `collectionOf`, as a request to a server would give it. */
export const generateCollection = async (
  config: { type: Collection['type']; id: string },
  delay = 250,
): Promise<Collection> => {
  await sleep(delay)
  return collectionOf(config)
}

/** The albums and playlists the member saved (made up). */
export const LIBRARY = (
  [
    ['album', '3'],
    ['album', '1'],
    ['playlist', '2'],
    ['playlist', '5'],
  ] as const
).map(([type, id]) => collectionOf({ type, id }))

/** Total length of tracks, in whole minutes. */
export const minutesOf = (tracks: readonly CollectionTrack[]) =>
  Math.round(tracks.reduce((total, track) => total + track.duration, 0) / 60)

/** A track of a collection, as the player plays it. */
export const playable = (track: CollectionTrack): Track => ({
  id: track.id,
  title: track.title,
  description: track.artist,
  cover: track.cover,
  src: DEMO_AUDIO,
})
