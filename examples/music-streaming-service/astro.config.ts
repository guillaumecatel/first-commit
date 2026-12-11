import node from '@astrojs/node'
import svelte from '@astrojs/svelte'
import {
  type FontFamily,
  fontFaces,
  fontPath,
  geistMono,
  satoshi,
} from '@first-commit/fonts'
import { paraglideVitePlugin } from '@inlang/paraglide-js'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

import routes from './routes'

/**
 * A family of `@first-commit/fonts` for Astro's font API: its variable
 * faces, served from `_astro/fonts` with a fallback font adjusted to its
 * metrics. `<Font>` (`Document.astro`) writes their `@font-face` and
 * preloads them.
 */
const font = (family: FontFamily, cssVariable: `--font-${string}`) => {
  const [first, ...rest] = fontFaces(family).map((face) => ({
    src: [`@first-commit/fonts/${fontPath(face, 'woff2')}`] satisfies [string],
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

export default defineConfig({
  trailingSlash: 'never',
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  integrations: [svelte()],
  fonts: [
    font(satoshi, '--font-satoshi'),
    font(geistMono, '--font-geist-mono'),
  ],
  vite: {
    plugins: [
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
