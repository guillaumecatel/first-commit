import { defaults, modifiers } from '@first-commit/design-tokens/modifiers'
import type { Decorator, Preview } from '@storybook/svelte-vite'
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events'
import { addons } from 'storybook/preview-api'

import '../src/styles/preview.css'
import { ThemedDocsContainer } from './ThemedDocsContainer'
import ThemeRoot from './ThemeRoot.svelte'

const ICONS: Record<string, string> = {
  theme: 'mirror',
  brand: 'paintbrush',
  density: 'component',
  motion: 'play',
}

/*
 * One toolbar menu per design token modifier, generated from the resolver, so
 * a new theme or brand shows up here without touching Storybook.
 */
const globalTypes: Preview['globalTypes'] = {
  ...Object.fromEntries(
    modifiers.map((modifier) => [
      modifier.name,
      {
        description: modifier.description,
        toolbar: {
          title: modifier.name.charAt(0).toUpperCase() + modifier.name.slice(1),
          icon: ICONS[modifier.name],
          items: modifier.contexts.map((context) => ({
            value: context,
            title: context,
          })),
          dynamicTitle: true,
        },
      },
    ]),
  ),
  layout: {
    description: 'Render the story once, or once per theme side by side',
    toolbar: {
      title: 'Layout',
      icon: 'sidebyside',
      items: [
        { value: 'single', title: 'Single theme' },
        { value: 'themes', title: 'All themes side by side' },
      ],
      dynamicTitle: true,
    },
  },
}

/*
 * The Vitest projects set `STORYBOOK_THEME` to run every story, with its play
 * function and accessibility checks, in each theme, and `STORYBOOK_MOTION` to
 * `reduced` so enter/exit animations do not race the assertions.
 */
const initialTheme =
  (import.meta.env.STORYBOOK_THEME as string | undefined) ?? defaults.theme
const initialMotion =
  (import.meta.env.STORYBOOK_MOTION as string | undefined) ?? defaults.motion

/*
 * The decorator themes the stories, but an MDX page without a story never runs
 * it: apply the modifiers on <html> whenever the globals are set or change,
 * so docs pages follow the toolbar too.
 */
const applyModifiers = ({ globals }: { globals: Record<string, string> }) => {
  const root = document.documentElement
  for (const { name, attribute } of modifiers) {
    if (globals[name]) root.setAttribute(attribute, globals[name])
  }
  // Read by the Foundations docs blocks (one column, or one per theme).
  root.setAttribute('data-docs-layout', globals.layout ?? 'single')
}
const channel = addons.getChannel()
channel.on(SET_GLOBALS, applyModifiers)
channel.on(GLOBALS_UPDATED, applyModifiers)

const withTheme: Decorator = (_, context) => ({
  Component: ThemeRoot,
  props: {
    contexts: Object.fromEntries(
      modifiers.map(({ name }) => [name, context.globals[name]]),
    ),
    layout: context.globals.layout ?? 'single',
  },
})

/*
 * Visual regression (`bun run test:visual`): after its play function, every
 * story tagged `visual` is compared to its baseline screenshot, per theme.
 */
const afterEach: Preview['afterEach'] = async ({ canvasElement, id, tags }) => {
  const matchScreenshot = (
    globalThis as {
      __matchScreenshot?: (
        element: HTMLElement,
        storyId: string,
      ) => Promise<void>
    }
  ).__matchScreenshot
  if (matchScreenshot && tags.includes('visual')) {
    await matchScreenshot(canvasElement, id)
  }
}

const preview: Preview = {
  globalTypes,
  afterEach,
  initialGlobals: {
    ...defaults,
    theme: initialTheme,
    motion: initialMotion,
    layout: 'single',
  },
  decorators: [withTheme],
  parameters: {
    docs: {
      container: ThemedDocsContainer,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'error',
    },

    options: {
      storySort: {
        order: [
          'Welcome',
          'Foundations',
          [
            'Architecture',
            'Colors',
            'Typography',
            'Spacing & sizes',
            'Radius & elevation',
            'Motion',
            'Component tokens',
          ],
          'Components',
          ['All', '*'],
          'Examples',
          'Utilities',
        ],
      },
    },
  },
}

export default preview
