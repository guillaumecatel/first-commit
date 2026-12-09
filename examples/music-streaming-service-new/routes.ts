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
    pattern: '/:path(.*)?',
    localized: [
      // The prefixed locales first: `/:path` would match `/ar/…` too.
      ['fr', '/:path(.*)?'],
      ['en', '/en/:path(.*)?'],
      ['ar', '/ar/:path(.*)?'],
    ],
  },
] as Runtime['urlPatterns']
