# @first-commit/storybook

Documentation and test bench of the `@first-commit/components` library, built
with [Storybook](https://storybook.js.org) for Svelte and Vite.

This app is private and is not deployed: it consumes the components and the
design tokens through the workspace protocol.

## Scripts

Run them from this folder, or through Turborepo from the repository root.

| Script                | Description                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------- |
| `bun run dev`         | Start Storybook on http://localhost:6006                                                            |
| `bun run build`       | Build the static Storybook into `storybook-static/`                                                 |
| `bun run test`        | Run every story as a test in Chromium, in each theme (Vitest, with coverage)                        |
| `bun run test:visual` | Compare the stories tagged `visual` with their baseline screenshots, in each theme (`-u` to update) |
| `bun run typecheck`   | Type-check the stories and the Storybook config                                                     |

Stories import `@first-commit/components` from its `dist` folder: build the
library first (`bun run build` from the root does it), or run `bun run dev`
from the root to rebuild it on change.

Tests need the Playwright Chromium browser:

```sh
bunx playwright install chromium
```

## Themes

The toolbar has one menu per design token modifier — **Theme** (light, dark,
high contrast), **Brand**, **Density**, **Motion** — generated from
`@first-commit/design-tokens/modifiers`, and a **Layout** menu rendering the
story once per theme, side by side. The decorator (`.storybook/ThemeRoot.svelte`)
applies the modifiers as data attributes on `<html>`, so portalled content is
themed too.

`bun run test` runs every story three times (Vitest projects `storybook`,
`storybook:dark`, `storybook:high-contrast`): play functions and axe checks,
contrast included, must pass in every theme. Tests run with reduced motion so
enter and exit animations do not race the assertions.

### Visual regression

Stories tagged `visual` (the building-block components and the theme sample) are compared with
baseline screenshots by `bun run test:visual`, in each theme. Baselines depend
on the operating system and browser version: create them on the reference
platform with `bun run test:visual -u` and commit the `__screenshots__` folders.

## Structure

```
src/
├── docs/                    # Helpers of the Foundations pages (token tables, contrast)
├── helpers/                 # Components used by some stories (hooks that must run at initialization)
├── stories/
│   ├── Welcome.mdx
│   ├── foundations/         # Token architecture, colors, typography, spacing, motion, component tokens, themes
│   ├── components/          # One <Component>.stories.svelte per component, and All (every component, live previews)
│   ├── examples/            # Screens composed from the components (ERP admin…)
│   └── utilities/           # Utility stories (Portal)
└── styles/
    └── preview.css          # Design tokens and Tailwind sources
public/
└── images/                  # Local images used by the stories
```

## Story conventions

- Write stories with [Svelte CSF](https://github.com/storybookjs/addon-svelte-csf)
  (`defineMeta` and `<Story>`), titled `Components/<Component>`, with the
  `autodocs` tag and a description linking to the Ark UI documentation.
- Spy on callbacks with `fn()` in the meta `args`, and expose the main props as
  controls in `argTypes`.
- Cover the default behavior with a `play` function, and add a `Controlled`
  story demonstrating the `bind:` props.
- Query elements by role and accessible name. Content rendered in a portal sits
  outside the story canvas: query it with
  `within(canvasElement.ownerDocument.body)`.
- Accessibility violations fail the tests. Only disable an axe rule for an
  upstream Ark UI issue, scoped to the affected stories, with a comment.
- Use the images in `public/images`, never remote URLs.
- When a story needs a hook that must run during component initialization
  (`useTour`, `useListCollection`…), render an example component from
  `src/helpers`.
- Screens composing several components go to `src/stories/examples`, titled
  `Examples/<Name>`, with `layout: 'fullscreen'`. They use the components and
  the design tokens only, and their play function covers the main user path.

New components and their story skeleton are created with the
`svelte-component` generator (`bun run gen` from the root).
