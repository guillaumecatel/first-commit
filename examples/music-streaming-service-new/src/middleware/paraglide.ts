import { defineMiddleware } from 'astro:middleware'

import { localizeHref } from '../messages/runtime'
import { paraglideMiddleware } from '../messages/server'

/** A response under another status (a rewrite answers a 200). */
const withStatus = (response: Response, status: number) =>
  new Response(response.body, { status, headers: response.headers })

/**
 * Renders every page in the locale of its URL. The error pages too: Astro
 * renders them outside the middleware (after a bare 404, or a failure),
 * where no locale is set, so they are rendered here, in the locale's.
 */
export default defineMiddleware((context, next) =>
  paraglideMiddleware(context.request, async ({ request }) => {
    try {
      const response = await next(request)
      // An album, a playlist… that Deezer does not know.
      if (response.status === 404 && response.body === null) {
        return withStatus(await context.rewrite(localizeHref('/404')), 404)
      }
      return response
    } catch (error) {
      console.error(error)
      context.locals.failed = `${context.url.pathname}${context.url.search}`
      return withStatus(await context.rewrite(localizeHref('/500')), 500)
    }
  }),
)
