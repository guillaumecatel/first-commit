/**
 * The catalog from the browser: through the app's endpoints, never Deezer
 * itself (it sends no CORS headers).
 */
import type { CollectionTrack, CollectionType, SearchResults } from './types'

/** The tracks of an album or a playlist (`/api/queue/{type}/{id}`). */
export const fetchTracks = async (
  type: CollectionType,
  id: string,
): Promise<CollectionTrack[]> => {
  const response = await fetch(`/api/queue/${type}/${encodeURIComponent(id)}`)
  if (!response.ok) throw new Error(`Tracks unavailable (${response.status})`)
  return response.json()
}

/** Tracks, albums and playlists matching a query (`/api/search`). */
export const searchCatalog = async (
  query: string,
  signal?: AbortSignal,
): Promise<SearchResults> => {
  const params = new URLSearchParams({ q: query })
  const response = await fetch(`/api/search?${params}`, { signal })
  if (!response.ok) throw new Error(`Search unavailable (${response.status})`)
  return response.json()
}
