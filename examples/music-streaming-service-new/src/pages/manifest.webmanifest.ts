import type { APIRoute } from 'astro'

import { CONFIG } from '#/config'

import { getLocale, getTextDirection, localizeHref } from '#/messages/runtime'

export const GET: APIRoute = () => {
  const locale = getLocale()
  const manifest = {
    name: CONFIG.app.name,
    short_name: CONFIG.app.name,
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
