# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Astro 7 app with the Svelte integration, Tailwind CSS v4, the design tokens
  theme, the fonts and the components
- Home page sketch composed only from the layout and building block
  components (no markup, no classes)
- Album header and tracklist on the home page, with the page header, table
  and link components
- Tonal, a fictional music streaming service: home (recently played, made
  for you), search as you type (query in the URL), library (saved albums and
  playlists, liked tracks) and album and playlist pages (play, save, add to
  queue, go to artist, copy link, tracklist with play and like per track, a click on a row plays it)
- App frame with a resizable sidebar (navigation, theme toggle, library)
  that narrows to icons and keeps its width, a back button on every page but
  the home page and, on small screens, a header and a bottom tab bar; pages swap with the client router,
  so playback goes on from page to page
- Player built from the design system components (`src/components/player`):
  now playing bar, previous and next, shuffle, repeat, seek, volume, mute and
  a queue drawer; islands share one `PlayerState` (`src/lib/app.ts`), and a
  clock stands in for the media until the catalog has audio files
- Generated monochrome covers, served as SVG files
- Server-side rendering with the Node adapter, served by `server.mjs` with
  gzip or Brotli compression (`bun run preview`, `bun run start`)
- A description per page, search results rendered on the server, and the
  covers of the first screen loaded with the page (Lighthouse 100 in every
  category, desktop and mobile)
- Library and theme kept in `localStorage`
- Unit tests of the play order (`bun run test`)
