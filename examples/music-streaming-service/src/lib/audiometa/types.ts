/**
 * Objects of the audiometa.io Web API (v1), after its OpenAPI schema
 * (https://api.audiometa.io/v1/openapi.json). IDs are prefixed by their type:
 * `amart_` (artist), `amalb_` (album), `amtrk_` (track).
 */

export type ArtistId = `amart_${string}`
export type AlbumId = `amalb_${string}`
export type TrackId = `amtrk_${string}`

export interface Image {
  url: string
  height: number | null
  width: number | null
}

/** Fields shared by every object. */
interface Entity<Type extends string, Id extends string> {
  id: Id
  type: Type
  name: string
  /** API URL of the full object. */
  href: string
  /** `audiometa:<type>:<id>`. */
  uri: string
  /** Links to the platforms (`spotify`, `youtube`…). */
  external_urls: Record<string, string>
}

export type SimplifiedArtist = Entity<'artist', ArtistId>

export interface Artist extends SimplifiedArtist {
  images: Image[]
  /** 0–100. */
  popularity: number
  genres: string[]
  /** ISO 3166-1 alpha-2. */
  country_code: string | null
  bio: string | null
  external_ids: Record<string, string>
  followers: { total: number | null }
  stats: ArtistStats
}

export interface ArtistStats {
  spotify_monthly_listeners: number | null
  spotify_followers: number | null
  youtube_subscribers: number | null
  instagram_followers: number | null
  tiktok_followers: number | null
  soundcloud_followers: number | null
  facebook_followers: number | null
}

/** An artist found by a search: an artist with its pictures and popularity. */
export interface ArtistResult extends SimplifiedArtist {
  images: Image[]
  popularity: number
}

export interface RelatedArtist extends SimplifiedArtist {
  images?: Image[]
  popularity?: number
  country_code?: string | null
}

export type AlbumType = 'album' | 'single' | 'ep' | 'compilation'

export interface SimplifiedAlbum extends Entity<'album', AlbumId> {
  /** `album`, `single`, `ep`, `compilation`… */
  album_type: AlbumType | (string & {})
  total_tracks: number | null
  images: Image[]
  /** `2024`, `2024-03` or `2024-03-15`, after `release_date_precision`. */
  release_date: string | null
  release_date_precision: 'year' | 'month' | 'day' | null
  artists: SimplifiedArtist[]
}

export interface Album extends SimplifiedAlbum {
  label: string | null
  /** Barcode. */
  upc: string | null
  popularity: number
  external_ids: Record<string, string>
  tracks: Paging<SimplifiedTrack> | null
}

export interface SimplifiedTrack extends Entity<'track', TrackId> {
  duration_ms: number | null
  explicit: boolean
  popularity: number
  /** A short extract, when a platform offers one. */
  preview_url: string | null
  disc_number: number | null
  track_number: number | null
  artists: SimplifiedArtist[]
}

export interface Playcounts {
  spotify: number | null
  youtube: number | null
  soundcloud: number | null
}

/** Pitch class: 0 = C, 1 = C♯… 11 = B. */
export type PitchClass = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11
/** 0 = minor, 1 = major. */
export type Mode = 0 | 1

export interface AudioFeatures {
  /** BPM. */
  tempo: number | null
  key: PitchClass | null
  mode: Mode | null
  /** 0–1. */
  energy: number | null
  /** 0–1. */
  danceability: number | null
  /** 0–1: from sad to happy. */
  valence: number | null
  /** dB. */
  loudness: number | null
  time_signature: number | null
}

export interface Track extends SimplifiedTrack {
  images: Image[]
  /** `isrc`… */
  external_ids: Record<string, string>
  album: SimplifiedAlbum | null
  playcounts: Playcounts
  audio_features: AudioFeatures
}

/** A track of an artist (their tracks, their top tracks). */
export interface ArtistTrack extends SimplifiedTrack {
  album?: SimplifiedAlbum | null
  playcounts?: Playcounts
}

/** A track found by key, tempo or label. */
export interface BrowseTrack extends SimplifiedTrack {
  /** Missing or null when the API knows no album. */
  album?: (SimplifiedAlbum & { label?: string | null }) | null
  audio_features?: AudioFeatures
}

/** A page of a list: `next` and `previous` are the API URLs of the others. */
export interface Paging<Item> {
  href: string
  items: Item[]
  limit: number
  offset: number
  next: string | null
  previous: string | null
  total: number
}

export type SearchType = 'artist' | 'album' | 'track'

export interface SearchResults {
  artists?: Paging<ArtistResult>
  albums?: Paging<SimplifiedAlbum>
  tracks?: Paging<SimplifiedTrack>
}

/** Error body of every failed request. */
export interface ErrorBody {
  error: { status: number; message: string }
}
