import type { APIRoute } from 'astro'

import { APP } from '#/data/catalog'
import { getLocale, getTextDirection, localizeHref } from '#/messages/runtime'

/**
 * Web app manifest, in the locale of the request (`/en/manifest.webmanifest`
 * …): the Paraglide middleware routes every locale here, and `Head` links
 * the one of the page.
 */
export const GET: APIRoute = () => {
  const locale = getLocale()
  const manifest = {
    name: APP.name,
    short_name: APP.name,
    lang: locale,
    dir: getTextDirection(locale),
    start_url: localizeHref('/', { locale }),
    scope: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      { src: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
      { src: '/logo.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
  }
  return new Response(JSON.stringify(manifest), {
    headers: { 'Content-Type': 'application/manifest+json' },
  })
}
