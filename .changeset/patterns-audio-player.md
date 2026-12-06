---
"@first-commit/components": minor
---

Patterns: compositions of components with their model, exported from
`@first-commit/components/patterns/<name>`.

- `patterns/audio-player`: `Root`, `RootProvider`, `Context`, `Playback`,
  `PlayButton`, `PreviousButton`, `NextButton`, `ShuffleToggle`,
  `RepeatButton`, `Progress` and `Volume`, wired to an `AudioPlayerState` (the
  list, its order, the queue, repeat, volume). Icons come through the parts'
  children, labels through props.
- `sync:exports` exports the modules of `src/patterns` too.
