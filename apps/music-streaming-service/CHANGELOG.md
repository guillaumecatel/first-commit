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
- Track page (`/tracks/<id>`): the cover in large, the controls and what
  plays next when it is the track playing (it follows the player), a play
  button and the rest of the album otherwise; a click on the player bar
  (outside its controls) or its open button opens it, rising like a sheet
- View transitions between pages: covers fly to the album page, headings
  rise into view, blocks arrive one after the other; on a change of track,
  only the title of the player bar moves
- Carousels for the rows of the home page (and of search on small screens),
  a bar on every page with the back button and a member menu, hover, focus
  and current states on the cards, the library items and the tracklist rows
- Section headers (title, actions at its end, content below) built with
  the design system's `Section`: the rows of the home page, search, what
  plays next; the rows of the home page run to the edges of the page and
  fade out over its gutters
- Logo (a T whose stem is a treble clef), in the sidebar and the header, and
  as the favicon
