# storybook

Documentation and test bench of the `@first-commit/components` library, built
with [Storybook](https://storybook.js.org) for Svelte and Vite.

This app is private and is not deployed: it consumes the components and the
design tokens through the workspace protocol.

## Scripts

Run them from this folder, or through Turborepo from the repository root.

| Script              | Description                                                   |
| ------------------- | ------------------------------------------------------------- |
| `bun run dev`       | Start Storybook on http://localhost:6006                      |
| `bun run build`     | Build the static Storybook into `storybook-static/`           |
| `bun run test`      | Run every story as a test in Chromium (Vitest, with coverage) |
| `bun run typecheck` | Type-check the stories and the Storybook config               |

Stories import `@first-commit/components` from its `dist` folder: build the
library first (`bun run build` from the root does it), or run `bun run dev`
from the root to rebuild it on change.

Tests need the Playwright Chromium browser:

```sh
bunx playwright install chromium
```

## Structure

```
src/
├── stories/
│   ├── Welcome.mdx
│   ├── components/          # One <Component>.stories.svelte per component
│   │   └── examples/        # Example components used by some stories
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
  `src/stories/components/examples`.

New components and their story skeleton are created with the
`svelte-component` generator (`bun run gen` from the root).
