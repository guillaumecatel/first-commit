# @first-commit/music-streaming-service

Music streaming app built with [Astro](https://astro.build) and the First
Commit design system.

Pages are written with the components of `@first-commit/components` only: no
HTML markup nor Tailwind classes, except in the document shell
(`src/layouts/Layout.astro`).

## Scripts

Run from this folder (or with `--filter` from the root):

| Command             | Action                                       |
| ------------------- | -------------------------------------------- |
| `bun run dev`       | Dev server on `localhost:4321`               |
| `bun run build`     | Node server build (standalone) in `dist/`    |
| `bun run preview`   | Serves the build, compressed (`server.mjs`)  |
| `bun run start`     | Same, to run in production                   |
| `bun run typecheck` | `astro check` (Astro, Svelte and TypeScript) |
| `bun run test`      | Unit tests of the play order                 |

The standalone server of `@astrojs/node` sends responses uncompressed:
`server.mjs` imports its request handler and serves it with gzip or Brotli
(`compression`). Set `HOST` and `PORT` to change where it listens
(`localhost:4321` by default). Behind a proxy or a CDN that compresses,
`node dist/server/entry.mjs` runs the build as is.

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

## The app

Tonal is a fictional streaming service; its catalog (`src/data/catalog.ts`)
is made up.

| Route               | Page                                                        |
| ------------------- | ----------------------------------------------------------- |
| `/`                 | Recently played albums and playlists made for you           |
| `/search?q=`        | Search as you type, albums, playlists and tracks            |
| `/library`          | Saved albums and playlists, liked tracks                    |
| `/collections/[id]` | Album or playlist: play, save, more actions and tracklist   |
| `/covers/[id].svg`  | Cover of a collection, drawn from its seed (`data/artwork`) |

`src/layouts/Layout.astro` lays the app out with `AppShell`: a resizable
sidebar (navigation, theme toggle, library) from `lg` up, which narrows to
icons and keeps its width in `localStorage`, a header and a bottom tab
bar (`Nav`) below, and the player bar in the footer. `<ClientRouter />` swaps
the pages without a reload, and the player bar is kept from page to page
(`transition:persist`), so playback goes on. Every page but the home page
starts with a back button. A click on a tracklist row plays its track (the
row handles the click; its play button keeps it reachable with the
keyboard).

| Folder                  | Content                                                         |
| ----------------------- | --------------------------------------------------------------- |
| `src/pages`             | Routes, written with design system components only              |
| `src/islands`           | Svelte islands hydrated in the pages (`client:load`…)           |
| `src/components`        | Svelte components of the app, used by the islands               |
| `src/components/player` | The player, as parts: `Bar`, `PlayButton`, `Progress`, `Queue`… |
| `src/lib`               | State: the player, the library, the interface (`app.ts`)        |
| `src/data`              | Catalog and covers                                              |

Islands and components follow the rule of the pages: design system components
only, no markup nor classes. A list of cards renders in one island
(`CollectionGrid`): an island per card would put `astro-island` elements
between the list and its items, which screen readers then misread.

Each page passes a `description` to the layout. The search page passes its
query (`?q=`) to its island, so the server renders the results.

### Shared state

Islands hydrate separately, so a Svelte context cannot reach them all:
`src/lib/app.ts` creates the app's player (`AudioPlayerState`), `Library` and
`Ui`, and every island imports them. The bundle shares the module and the client router
keeps it alive, so the bar, the play buttons and the library stay in step
across islands and pages.

- The player comes from the design system's audio player pattern
  (`@first-commit/components/patterns/audio-player`): the list playing and
  its order (shuffle), the tracks added by hand, repeat, volume. The parts of
  the pattern read it through a context, so each island that renders them
  wraps itself in an `AudioPlayer.RootProvider` with the app's player.
  `components/player` gives them the app's icons and adds the app's own
  parts (the track playing, the queue, the up next list).
- `Library`: saved collections and liked tracks, in `localStorage`. The server
  renders the defaults and `restore()` loads the stored library once the
  islands run, so hydration matches.
- `Ui`: the queue drawer and the messages announced to assistive
  technologies.

The catalog has no audio files yet: `AudioPlayer.Playback`, rendered once in
the player bar, advances the playback of the tracks without media.

## Fonts

Satoshi is under the ITF Free Font License, which forbids redistribution: the
repository and the app stay private. Check the license before deploying the
app publicly.
