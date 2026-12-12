---
"@guillaumecatel/design-tokens": minor
"@guillaumecatel/svelte": minor
---

Breaking: the default brand is renamed `bauhaus` (`data-brand="bauhaus"`). It stays mostly monochrome, with an electric acid green accent, the same in every theme.

New `color.action.*` role, for buttons, navigation and selected rows. Each brand sets its ink per theme in `palette.action`: neutral in `bauhaus`, teal in `alt`. `color.accent.*` is kept for states (checked, in progress, picked date, focus); each brand maps it per theme in `palette.accent`. New `color.accent.edge` (outline of the checked controls), `color.accent.track` and `color.accent.track-loaded` keep a light accent readable on white.

Breaking: the `accent` tone of `button` is renamed `action`.
