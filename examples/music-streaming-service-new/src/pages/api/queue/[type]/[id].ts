/**
 * The tracks of an album, a playlist or an artist (its top tracks), as JSON
 * (`CollectionTrack[]`): the play buttons of the cards load them to fill
 * the queue. Deezer is called from the server (it sends no CORS headers),
 * through the catalog cache.
 */
import type { APIRoute } from 'astro'

import { getArtist, getCollection } from '#/lib/catalog/server'
import type { CollectionTrack, MediaType } from '#/lib/catalog/types'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      // The preview URLs are signed for a while: a short cache.
      'cache-control': 'private, max-age=300',
    },
  })

const loadTracks = async (
  type: MediaType,
  id: string,
): Promise<CollectionTrack[] | null> => {
  if (type === 'artist') return (await getArtist(id))?.top ?? null
  return (await getCollection(type, id))?.tracks ?? null
}

const isMediaType = (type: string | undefined): type is MediaType =>
  type === 'album' || type === 'playlist' || type === 'artist'

export const GET: APIRoute = async ({ params }) => {
  const { type, id = '' } = params
  if (!isMediaType(type)) return json({ error: 'Not found' }, 404)
  try {
    const tracks = await loadTracks(type, id)
    return tracks ? json(tracks) : json({ error: 'Not found' }, 404)
  } catch {
    return json({ error: 'Unavailable' }, 502)
  }
}
