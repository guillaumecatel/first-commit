# @first-commit/music-streaming-service

Music streaming app built with [Astro](https://astro.build) and the First
Commit design system.

Pages are written with the components of `@first-commit/components` only: no
HTML markup nor Tailwind classes, except in the document shell
(`src/layouts/Layout.astro`).

## Scripts

Run from this folder (or with `--filter` from the root):

| Command             | Action                                         |
| ------------------- | ---------------------------------------------- |
| `bun run dev`       | Dev server on `localhost:4321`, on the network |
| `bun run build`     | Static build in `dist/`                        |
| `bun run preview`   | Serves the build                               |
| `bun run typecheck` | `astro check` (Astro, Svelte and TypeScript)   |

## Design system

`src/styles/global.css` loads the fonts, the Tailwind theme of the design
tokens and scans the components:

```css
@import "@first-commit/fonts/css";
@import "@first-commit/design-tokens/tailwind.css";

@source "../../node_modules/@first-commit/components";
```

Themes follow `prefers-color-scheme` and `prefers-contrast`; set
`data-theme`, `data-brand` or `data-density` on `<html>` to force them (see
`packages/design-tokens/README.md`).

## Astro and compound components

An `.astro` file renders each component on its own, so a part never sees its
root's context. Building blocks (`Heading`, `Text`, `Button`, `Card`…) work
in `.astro` files; components that need their root's state (every Ark UI
component, compound components) are composed in a Svelte island
(`client:load`, `client:visible`…).

## Fonts

Satoshi is under the ITF Free Font License, which forbids redistribution: the
repository and the app stay private. Check the license before deploying the
app publicly.
