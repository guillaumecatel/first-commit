---

"@first-commit/design-tokens": minor
"@first-commit/components": minor
---

Token-driven design system.

- Design tokens: three layers (primitives, semantic, component tokens) and four
  orthogonal modifiers (theme: light, dark, high contrast; brand; density;
  motion), applied with `data-*` attributes. Strict Tailwind theme generated
  from the tokens, `modifiers.js` export, and WCAG 2.2 AA contrast checks for
  every theme and brand at build time.
- Components: every component is styled from the tokens, with `size`, `tone`
  and `variant` props where relevant, shared style recipes, and new primitives:
  `button`, `input`, `textarea`, `badge`, `card`, `text`, `heading`, `icon`,
  `spinner`, `separator`.
