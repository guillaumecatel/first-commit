---
"@first-commit/svelte": minor
---

`Drawer`: a `size` on the root, `sheet` (the default, a panel at the edge of the swipe direction) or `full` (a sheet on the canvas over the whole viewport but a strip at the top, where the page under shows, clearing the safe areas of an installed app: a player opened in full). `Drawer.SwipeArea` is in the flow: it wraps what a swipe opens the drawer from, a strip at an edge of the screen (hidden from assistive technologies while empty) or a mini player, whose content stays exposed and whose taps go through.
