/**
 * The queue of an album, a playlist, a mix or a track, as JSON: the play
 * buttons of the cards load it (`QueueTrack[]` and the index to start at).
 */
import type { APIRoute } from 'astro'

import { DeezerError } from '#/lib/deezer'
import { loadQueue } from '#/lib/queue/server'
import { QUEUE_TYPES, type QueueType } from '#/lib/queue/types'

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
  const type = params.type as QueueType
  const id = Number(params.id)
  if (!QUEUE_TYPES.includes(type) || !Number.isInteger(id) || id <= 0) {
    return json({ error: 'Not found' }, 404)
  }
  try {
    return json(await loadQueue(type, id))
  } catch (error) {
    if (error instanceof DeezerError && error.notFound) {
      return json({ error: 'Not found' }, 404)
    }
    return json({ error: 'Unavailable' }, 502)
  }
}
