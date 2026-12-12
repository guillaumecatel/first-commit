import node from '@astrojs/node'
import svelte from '@astrojs/svelte'
import {
  type FontFamily,
  fontFaces,
  fontPath,
  geist,
  instrumentSans,
} from '@guillaumecatel/fonts'
import { paraglideVitePlugin } from '@inlang/paraglide-js'
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

import routes from './routes'

/**
 * A family of `@guillaumecatel/fonts` for Astro's font API: its variable
 * faces, served from `_astro/fonts` with a fallback font adjusted to its
 * metrics. `<Font>` (`Document.astro`) writes their `@font-face` and
 * preloads them.
 */
const font = (family: FontFamily, cssVariable: `--font-${string}`) => {
  const [first, ...rest] = fontFaces(family).map((face) => ({
    src: [`@guillaumecatel/fonts/${fontPath(face, 'woff2')}`] satisfies [
      string,
    ],
    weight: Array.isArray(face.weight)
      ? face.weight.join(' ')
      : String(face.weight),
    style: face.style,
  }))
  if (!first) throw new Error(`${family.name} has no faces`)
  const variants: [typeof first, ...(typeof first)[]] = [first, ...rest]
  return {
    provider: fontProviders.local(),
    name: family.name,
    cssVariable,
    fallbacks: [family.fallback],
    options: { variants },
  }
}

/**
 * The modules of the page scripts (`<script>` of a layout, Astro's client
 * router): left out of the islands' chunks, so that a page script imports
 * none of the islands' code (Svelte, the components), and runs at once.
 */
const PAGE_SCRIPT =
  /\.astro\?|[\\/]astro[\\/]dist[\\/]|[\\/]lib[\\/]server-islands/

/**
 * The islands' chunks, by the islands that import them, the small ones
 * merged: some forty files on a page instead of eighty, fetched in fewer
 * round trips (a browser opens six connections to a server over HTTP/1.1).
 */
const islandChunks = {
  name: 'shared',
  test: (id: string) => !PAGE_SCRIPT.test(id),
  entriesAware: true,
  entriesAwareMergeThreshold: 16_000,
}

export default defineConfig({
  trailingSlash: 'never',
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  integrations: [svelte()],
  fonts: [
    font(instrumentSans, '--font-instrument-sans'),
    font(geist, '--font-geist'),
  ],
  vite: {
    environments: {
      client: {
        build: {
          rolldownOptions: {
            output: {
              codeSplitting: {
                groups: [islandChunks],
              },
            },
          },
        },
      },
    },
    plugins: [
      svelteDevtools(),
      tailwindcss(),
      paraglideVitePlugin({
        project: '../../project.inlang',
        outdir: './src/messages',
        strategy: ['url', 'preferredLanguage'],
        urlPatterns: routes,
      }),
    ],
  },
})
