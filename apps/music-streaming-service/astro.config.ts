import node from '@astrojs/node'
import svelte from '@astrojs/svelte'
import { paraglideVitePlugin } from '@inlang/paraglide-js'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

import routes from './routes'

// https://astro.build/config
export default defineConfig({
  trailingSlash: 'never',
  output: 'server',
  adapter: node({
    mode: 'standalone',
  }),
  integrations: [svelte()],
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
