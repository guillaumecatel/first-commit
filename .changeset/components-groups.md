---
"@first-commit/svelte": minor
---

Breaking: the package is renamed `@first-commit/svelte`, and every module
moves to a folder of its group, which its import path follows.

- `components/`: every component (`@first-commit/components/button` →
  `@first-commit/svelte/components/button`).
- `layout/`: `shell`, `box`, `stack`, `inline`, `grid`, `container`,
  `show` (`@first-commit/components/box` → `@first-commit/svelte/layout/box`).
- `utilities/`: `visually-hidden`, `portal`, `locale`
  (`@first-commit/components/portal` →
  `@first-commit/svelte/utilities/portal`).
- The recipes stay at `@first-commit/svelte/recipes`.
- `sync:exports`, `check:styles` and the `svelte-component` generator read the
  module groups; the generator writes new components to `src/components`.
