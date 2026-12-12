/// <reference types="vitest/config" />

// https://vite.dev/config/
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { schemes } from '@guillaumecatel/design-tokens/modifiers'
import { paraglideVitePlugin } from '@inlang/paraglide-js'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vite'

const dirname =
  typeof __dirname !== 'undefined'
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url))

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
/**
 * Every story runs once per scheme (mode and contrast): the play functions and
 * the accessibility checks (contrast included) must pass in all of them.
 */
const SCHEMES = schemes.map(({ name }) => name)
/** Low contrast only softens the standard one: no screenshots of its own. */
const VISUAL_SCHEMES = schemes
  .filter(({ contrast }) => contrast !== 'low')
  .map(({ name }) => name)

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
/** Storybook test project of one scheme (`visual` also compares screenshots). */
const storybookProject = (scheme: string, visual = false) => ({
  extends: true as const,
  plugins: [
    // The plugin will run tests for the stories defined in your Storybook config
    // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
    storybookTest({
      configDir: path.join(dirname, '.storybook'),
      // Screenshots are taken of the stories tagged `visual` only.
      ...(visual ? { tags: { include: ['visual'] } } : {}),
    }),
  ],
  define: {
    'import.meta.env.STORYBOOK_SCHEME': JSON.stringify(scheme),
    'import.meta.env.STORYBOOK_MOTION': JSON.stringify('reduced'),
  },
  test: {
    name: [visual ? 'visual' : 'storybook', scheme === 'light' ? '' : scheme]
      .filter(Boolean)
      .join(':'),
    setupFiles: visual ? ['./.storybook/vitest.visual-setup.ts'] : [],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({}),
      instances: [{ browser: 'chromium' as const }],
      viewport: { width: 1024, height: 768 },
      expect: {
        toMatchScreenshot: {
          comparatorName: 'pixelmatch' as const,
          comparatorOptions: { allowedMismatchedPixelRatio: 0.01 },
        },
      },
    },
  },
})

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [
    svelte(),
    tailwindcss(),
    // Compiles the messages of `translations/` (same options as `bun run i18n`,
    // which typecheck runs first). The Storybook toolbar sets the locale: no
    // cookie, the global variable holds it.
    paraglideVitePlugin({
      project: '../../project.inlang',
      outdir: './src/translations',
      strategy: ['globalVariable', 'baseLocale'],
    }),
  ],
  test: {
    // Coverage of the component library by the stories' play functions.
    coverage: {
      provider: 'v8',
      // The library lives outside this app.
      allowExternal: true,
      include: ['../../packages/svelte/src/**/*.{ts,svelte}'],
      reporter: ['text-summary', 'html', 'lcovonly'],
      // Just under the current coverage: a drop fails the run.
      thresholds: { lines: 80, statements: 80, functions: 78 },
    },
    projects: [
      ...SCHEMES.map((scheme) => storybookProject(scheme)),
      // Visual regression: `bun run test:visual` (`-u` to update baselines).
      ...VISUAL_SCHEMES.map((scheme) => storybookProject(scheme, true)),
    ],
  },
})
