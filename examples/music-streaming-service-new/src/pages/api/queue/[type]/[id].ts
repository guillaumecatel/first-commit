/**
 * The tracks of an album or a playlist, as JSON (`CollectionTrack[]`): the
 * play buttons of the cards load them to fill the queue. Deezer is called
 * from the server (it sends no CORS headers), through the catalog cache.
 */
import type { APIRoute } from 'astro'

import { getCollection } from '#/lib/catalog/server'
import type { CollectionType } from '#/lib/catalog/types'

const TYPES: readonly string[] = [
  'album',
  'playlist',
] satisfies CollectionType[]

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      // The preview URLs are signed for a while: a short cache.
      'cache-control': 'private, max-age=300',
    },
  })

export const GET: APIRoute = async ({ params }) => {
  const { type, id = '' } = params
  if (!type || !TYPES.includes(type)) return json({ error: 'Not found' }, 404)
  try {
    const collection = await getCollection(type as CollectionType, id)
    if (!collection) return json({ error: 'Not found' }, 404)
    return json(collection.tracks)
  } catch {
    return json({ error: 'Unavailable' }, 502)
  }
}
