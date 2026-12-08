/**
 * Client of the audiometa.io Web API: one typed method per endpoint, the
 * errors as `AudiometaError`, and the rate limit (100 requests a minute per
 * key) waited out. It sends the secret API key, so it runs on the server
 * only: create it with `audiometa()` from `./server`.
 */
import type {
  Album,
  AlbumId,
  AlbumType,
  Artist,
  ArtistId,
  ArtistTrack,
  BrowseTrack,
  ErrorBody,
  Mode,
  Paging,
  PitchClass,
  RelatedArtist,
  SearchResults,
  SearchType,
  SimplifiedAlbum,
  SimplifiedTrack,
  Track,
  TrackId,
} from './types'

export const BASE_URL = 'https://api.audiometa.io/v1'

/** Most IDs a request for several objects takes. */
export const MAX_IDS = 50

export interface ClientOptions {
  /** `amsk_…`, from https://audiometa.io/dashboard/api. */
  apiKey: string
  baseUrl?: string
  /** Times a rate limited request (429) is sent again. */
  retries?: number
  fetch?: typeof fetch
}

export interface PageOptions {
  /** Page size: 20 by default, 50 at most. */
  limit?: number
  offset?: number
}

export interface BrowseOptions extends PageOptions {
  sort?: 'popularity' | 'tempo' | 'name' | 'key'
  /** `desc` by default. */
  order?: 'asc' | 'desc'
}

type Query = Record<string, string | number | readonly string[] | undefined>

/** A failed request, with the status and message of the API. */
export class AudiometaError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'AudiometaError'
    this.status = status
  }

  get notFound() {
    return this.status === 404
  }
}

/** Splits a list in chunks of `size`. */
export const chunk = <Item>(items: readonly Item[], size: number): Item[][] =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, (index + 1) * size),
  )

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Seconds to wait before a retry: `Retry-After`, else 2, 4, 8… */
const retryDelay = (response: Response, attempt: number) => {
  const header = Number(response.headers.get('retry-after'))
  return (header > 0 ? header : 2 ** (attempt + 1)) * 1000
}

export function createClient(options: ClientOptions) {
  const {
    apiKey,
    baseUrl = BASE_URL,
    retries = 2,
    fetch: send = fetch,
  } = options

  const url = (path: string, query: Query = {}) => {
    const target = new URL(`${baseUrl}${path}`)
    for (const [name, value] of Object.entries(query)) {
      if (value === undefined) continue
      target.searchParams.set(
        name,
        Array.isArray(value) ? value.join(',') : String(value),
      )
    }
    return target
  }

  /** GETs a path, or an API URL (`next` of a page). */
  async function get<Body>(path: string | URL, query?: Query): Promise<Body> {
    const target = path instanceof URL ? path : url(path, query)
    for (let attempt = 0; ; attempt++) {
      const response = await send(target, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: 'application/json',
        },
      })
      if (response.ok) return (await response.json()) as Body
      if (response.status === 429 && attempt < retries) {
        await sleep(retryDelay(response, attempt))
        continue
      }
      const body = (await response.json().catch(() => null)) as ErrorBody | null
      throw new AudiometaError(
        response.status,
        body?.error?.message ?? response.statusText,
      )
    }
  }

  /** GETs several objects by ID, 50 per request. */
  async function several<Item>(
    path: string,
    key: string,
    ids: readonly string[],
  ): Promise<Item[]> {
    const pages = await Promise.all(
      chunk(ids, MAX_IDS).map((part) =>
        get<Record<string, Item[]>>(path, { ids: part }),
      ),
    )
    return pages.flatMap((page) => page[key] ?? [])
  }

  return {
    /** Artists, albums and tracks matching `query` (all three by default). */
    search: (
      query: string,
      options: PageOptions & { types?: readonly SearchType[] } = {},
    ) =>
      get<SearchResults>('/search', {
        q: query,
        type: options.types,
        limit: options.limit,
        offset: options.offset,
      }),

    artist: (id: ArtistId) => get<Artist>(`/artists/${id}`),
    artists: (ids: readonly ArtistId[]) =>
      several<Artist>('/artists', 'artists', ids),
    artistAlbums: (
      id: ArtistId,
      options: PageOptions & { groups?: readonly AlbumType[] } = {},
    ) =>
      get<Paging<SimplifiedAlbum>>(`/artists/${id}/albums`, {
        include_groups: options.groups,
        limit: options.limit,
        offset: options.offset,
      }),
    artistTracks: (id: ArtistId, options: PageOptions = {}) =>
      get<Paging<ArtistTrack>>(`/artists/${id}/tracks`, { ...options }),
    topTracks: async (id: ArtistId) =>
      (await get<{ tracks: ArtistTrack[] }>(`/artists/${id}/top-tracks`))
        .tracks,
    relatedArtists: async (id: ArtistId) =>
      (
        await get<{ artists: RelatedArtist[] }>(
          `/artists/${id}/related-artists`,
        )
      ).artists,

    album: (id: AlbumId) => get<Album>(`/albums/${id}`),
    albums: (ids: readonly AlbumId[]) =>
      several<Album>('/albums', 'albums', ids),
    albumTracks: (id: AlbumId, options: PageOptions = {}) =>
      get<Paging<SimplifiedTrack>>(`/albums/${id}/tracks`, { ...options }),

    track: (id: TrackId) => get<Track>(`/tracks/${id}`),
    tracks: (ids: readonly TrackId[]) =>
      several<Track>('/tracks', 'tracks', ids),
    /** Tracks in a key (and mode: 0 minor, 1 major). */
    tracksByKey: (
      key: PitchClass,
      options: BrowseOptions & { mode?: Mode } = {},
    ) => get<Paging<BrowseTrack>>('/tracks/by-key', { key, ...options }),
    /** Tracks between two BPM, both included. */
    tracksByTempo: (min: number, max: number, options: BrowseOptions = {}) =>
      get<Paging<BrowseTrack>>('/tracks/by-tempo', {
        tempo_min: min,
        tempo_max: max,
        ...options,
      }),
    tracksByLabel: (label: string, options: BrowseOptions = {}) =>
      get<Paging<BrowseTrack>>('/tracks/by-label', { label, ...options }),

    /**
     * Every item of a list, page after page:
     * `for await (const album of client.all(client.artistAlbums(id)))`.
     * Each page is a request: mind the rate limit on long lists.
     */
    async *all<Item>(first: Promise<Paging<Item>>): AsyncGenerator<Item> {
      let page: Paging<Item> | null = await first
      while (page) {
        yield* page.items
        page = page.next ? await get<Paging<Item>>(new URL(page.next)) : null
      }
    },
  }
}

export type AudiometaClient = ReturnType<typeof createClient>
