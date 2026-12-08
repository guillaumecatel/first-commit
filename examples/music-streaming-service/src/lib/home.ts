/**
 * Rows of the home page, loaded on the server from the Deezer API. A row the
 * API cannot fill is left out; if the API is down, the page shows no row.
 */
import {
  type Album,
  type Artist,
  createClient,
  type Playlist,
  picture,
  type Radio,
} from '#/lib/deezer'
import { queueUrl } from '#/lib/queue/types'
import { m } from '#/messages/messages'
import { localizeHref } from '#/messages/runtime'

/** A card of a carousel: plain data, sent to the browser. */
export interface MediaItem {
  id: string
  title: string
  /** Page of the album, playlist or radio, in the locale of the request. */
  href: string
  /** Artist, curator. */
  subtitle?: string
  /** URL of the cover. */
  image?: string
  /** `2026`. */
  details?: string
  /** URL of its queue, which its play button loads (`/api/queue/…`). */
  queue: string
}

export interface HomeRow {
  /** Id of the heading, which names the carousel. */
  id: string
  title: string
  items: MediaItem[]
}

const deezer = createClient()

/**
 * Genres the "for you" playlists are drawn from: Pop, Rap, Rock, Dance,
 * R&B, Electro, Jazz, Soul.
 */
const GENRES = [132, 116, 152, 113, 165, 106, 129, 169]

const random = (max: number) => Math.floor(Math.random() * max)

const shuffle = <Item>(items: readonly Item[]) =>
  items
    .map((item) => ({ item, rank: Math.random() }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ item }) => item)

const albumItem = (album: Album, artist = album.artist): MediaItem => ({
  id: `album-${album.id}`,
  title: album.title,
  href: `/album/${album.id}`,
  subtitle: artist?.name,
  image: picture(album, 'cover'),
  details: album.release_date?.slice(0, 4),
  queue: queueUrl('album', album.id),
})

const playlistItem = (playlist: Playlist): MediaItem => ({
  id: `playlist-${playlist.id}`,
  title: playlist.title,
  href: `/playlist/${playlist.id}`,
  subtitle: playlist.user.name,
  image: picture(playlist, 'picture'),
  queue: queueUrl('playlist', playlist.id),
})

const radioItem = (radio: Radio): MediaItem => ({
  id: `radio-${radio.id}`,
  title: radio.title,
  href: `/radio/${radio.id}`,
  image: picture(radio, 'picture'),
  queue: queueUrl('radio', radio.id),
})

/** Albums of up to 3 artists related to `seed`, 6 each. */
async function albumsRelatedTo(seed: Artist | undefined) {
  if (!seed) return []
  const related = (await deezer.relatedArtists(seed.id, { limit: 3 })).data
  const discographies = await Promise.allSettled(
    related.map(async (artist) =>
      (await deezer.artistAlbums(artist.id, { limit: 6 })).data.map((album) =>
        albumItem(album, artist),
      ),
    ),
  )
  return discographies.flatMap((result) =>
    result.status === 'fulfilled' ? result.value : [],
  )
}

/**
 * 8 requests: the charts, the editors' selection, the radios by genre, the
 * playlists of a genre, related artists and their albums.
 */
async function loadItems() {
  const chart = await deezer.chart(0, { limit: 20 })
  const seed = chart.artists.data[random(chart.artists.data.length)]
  const [selection, radios, genrePlaylists, related] = await Promise.all([
    deezer.selection(0),
    deezer.radioGenres(),
    deezer.chartPlaylists(GENRES[random(GENRES.length)], { limit: 20 }),
    albumsRelatedTo(seed),
  ])
  return {
    playlists: chart.playlists.data.map(playlistItem),
    albums: chart.albums.data.map((album) => albumItem(album)),
    newReleases: selection.data.map((album) => albumItem(album)),
    // Mixes of every music genre, each once (a radio can sit in several).
    mixed: shuffle([
      ...new Map(
        radios.data
          .flatMap((genre) => genre.radios)
          .map((radio) => [radio.id, radio]),
      ).values(),
    ])
      .slice(0, 20)
      .map(radioItem),
    playlistsForYou: genrePlaylists.data.map(playlistItem),
    albumsForYou: related,
  }
}

type Items = Awaited<ReturnType<typeof loadItems>>

/**
 * The rows are kept for a while (in the memory of the server process): a
 * visit costs no request, and the quota (50 requests per 5 seconds) is
 * never reached, even while reloading in development.
 */
const CACHE_TTL = 5 * 60 * 1000
let cache: { items: Promise<Items>; expires: number } | undefined

function cachedItems(): Promise<Items> {
  if (!cache || cache.expires < Date.now()) {
    const items = loadItems()
    cache = { items, expires: Date.now() + CACHE_TTL }
    // A failure is not kept: the next visit tries again.
    items.catch(() => {
      if (cache?.items === items) cache = undefined
    })
  }
  return cache.items
}

export async function loadHomeRows(): Promise<HomeRow[]> {
  let items: Items | undefined
  try {
    items = await cachedItems()
  } catch (error) {
    console.error('[home] deezer:', error)
    return []
  }
  // The cache serves every locale: its links are localized per request.
  const localized = (list: MediaItem[]) =>
    list.map((item) => ({ ...item, href: localizeHref(item.href) }))
  const rows: HomeRow[] = [
    {
      id: 'home-playlists',
      title: m['examples.music-streaming-app.home.playlists'](),
      items: localized(items.playlists),
    },
    {
      id: 'home-albums',
      title: m['examples.music-streaming-app.home.albums'](),
      items: localized(items.albums),
    },
    {
      id: 'home-new-releases',
      title: m['examples.music-streaming-app.home.new_releases'](),
      items: localized(items.newReleases),
    },
    {
      id: 'home-mixed',
      title: m['examples.music-streaming-app.home.mixed_for_you'](),
      items: localized(items.mixed),
    },
    {
      id: 'home-playlists-for-you',
      title: m['examples.music-streaming-app.home.playlists_for_you'](),
      items: localized(items.playlistsForYou),
    },
    {
      id: 'home-albums-for-you',
      title: m['examples.music-streaming-app.home.albums_for_you'](),
      items: localized(items.albumsForYou),
    },
  ]
  return rows.filter((row) => row.items.length > 0)
}
