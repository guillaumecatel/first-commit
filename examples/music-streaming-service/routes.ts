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
      // The prefixed locales first: `/:path` would match `/ar/…` too.
      ['en', '/en/:path(.*)?'],
      ['ar', '/ar/:path(.*)?'],
      ['fr', '/:path(.*)?'],
    ],
  },
] as Runtime['urlPatterns']
