import type { APIRoute } from 'astro'

import { cover } from '../../data/artwork'
import { findCollection } from '../../data/catalog'

/** Cover of a collection, drawn from its seed. */
export const GET: APIRoute = ({ params }) => {
  const collection = findCollection(params.id ?? '')
  if (!collection) return new Response(null, { status: 404 })
  return new Response(
    cover(collection.kind, collection.seed, collection.inverted),
    {
      headers: {
        'Cache-Control': 'public, max-age=86400',
        'Content-Type': 'image/svg+xml',
      },
    },
  )
}
