---
"@first-commit/svelte": minor
"@first-commit/tsconfigs": minor
---

`@first-commit/svelte` is an internal package: it has no build step any
more and its exports point to the sources, compiled by the consuming app.
`@first-commit/tsconfigs` adds the `bun`, `node` and `svelte` presets, now used
by every workspace and the root.
