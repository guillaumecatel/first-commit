import type { Runtime } from '@inlang/paraglide-js'

export default [
  {
    pattern: '/',
    localized: [
      ['fr', '/'],
      ['en', '/en'],
      ['ar', '/ar'],
    ],
  },
  {
    pattern: '/about',
    localized: [
      ['fr', '/a-propos'],
      ['en', '/en/about'],
      ['ar', '/ar/about'],
    ],
  },
  {
    pattern: '/manifest.webmanifest',
    localized: [
      ['fr', '/manifest.webmanifest'],
      ['en', '/en/manifest.webmanifest'],
      ['ar', '/ar/manifest.webmanifest'],
    ],
  },
  {
    pattern: '/:path(.*)?',
    localized: [
      ['en', '/en/:path(.*)?'],
      ['fr', '/:path(.*)?'],
      ['ar', '/ar/:path(.*)?'],
    ],
  },
] as Runtime['urlPatterns']
