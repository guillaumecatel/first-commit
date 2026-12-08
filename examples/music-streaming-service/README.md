# @first-commit/music-streaming-service

Music streaming app built with [Astro](https://astro.build) and the First
Commit design system.

Pages are written with the components of `@first-commit/svelte` only: no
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

@source "../../node_modules/@first-commit/svelte";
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

`src/layouts/Layout.astro` lays the app out with `Shell`: a resizable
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
`src/lib/app.ts` creates the app's `PlayerState`, `Library` and `Ui`, and
every island imports them. The bundle shares the module and the client router
keeps it alive, so the bar, the play buttons and the library stay in step
across islands and pages.

- `PlayerState` (`src/lib/player`): the list playing and its order (shuffle),
  the tracks added by hand, repeat, volume. Its play order logic is pure and
  unit tested (`queue.test.ts`, `bun run test`).
- `Library`: saved collections and liked tracks, in `localStorage`. The server
  renders the defaults and `restore()` loads the stored library once the
  islands run, so hydration matches.
- `Ui`: the queue drawer and the messages announced to assistive
  technologies.

The catalog has no audio files yet: `components/player/Clock.svelte` advances
the playback with `player.tick()`.

## Fonts

Satoshi is under the ITF Free Font License, which forbids redistribution: the
repository and the app stay private. Check the license before deploying the
app publicly.

## audiometa.io API

`src/lib/audiometa` is a typed client of the
[audiometa.io](https://audiometa.io/v1/docs) Web API (artists, albums,
tracks, BPM, key, play counts).

1. Create a key in the [dashboard](https://audiometa.io/dashboard/api).
2. Copy `.env.example` to `.env` and set `AUDIOMETA_API_KEY` (`.env` is
   ignored by git).

The key is a secret: the client runs on the server only. Use it in the
frontmatter of a page or in an endpoint, never in an island:

```astro
---
import { formatKey } from '../lib/audiometa'
import { audiometa } from '../lib/audiometa/server'

const track = await audiometa().track('amtrk_Y1ZRh868fL6vg9A1')
const key = formatKey(track.audio_features) // "A♯ minor"
---
```

- One method per endpoint: `search`, `artist`, `artists`, `artistAlbums`,
  `artistTracks`, `topTracks`, `relatedArtists`, `album`, `albums`,
  `albumTracks`, `track`, `tracks`, `tracksByKey`, `tracksByTempo`,
  `tracksByLabel`.
- `artists`, `albums` and `tracks` take any number of IDs (50 per request).
- `all(page)` iterates over every item of a list, page after page.
- Failures throw an `AudiometaError` (`status`, `notFound`); a rate limited
  request (100 a minute per key) is sent again after `Retry-After`.
- `format.ts`: `formatKey`, `formatDuration`, `artistNames`, `pickImage`.
