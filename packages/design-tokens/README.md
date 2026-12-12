# @guillaumecatel/design-tokens

![Tested build helpers line coverage](https://raw.githubusercontent.com/guillaumecatel/guillaumecatel/badges/coverage-badges/design-tokens.svg)

Line coverage of build helpers loaded by Bun unit tests, not of the tokens.

Design tokens of this repository: the single source of truth for
every color, size, typography style, radius, shadow and duration of the
components.

Tokens are written as [DTCG](https://www.designtokens.org/) JSON in `src/` and
built by [Terrazzo](https://terrazzo.app/docs/) into CSS variables, a Tailwind v4
theme and a typed JavaScript resolver.

## Package status

This package is private: it is only consumed inside this monorepo
(by `@guillaumecatel/svelte` and the Storybook app). It is still built, so
the generated outputs are tested like a published package. `tailwindcss` is a
peer dependency: `tokens.tailwind.css` imports it.

```json
{
  "dependencies": {
    "@guillaumecatel/design-tokens": "workspace:*"
  }
}
```

## Usage

### Tailwind (recommended)

```css
@import "@guillaumecatel/design-tokens/tailwind.css";
```

It imports Tailwind, the token variables, and a theme made of the tokens only:
Tailwind's default palette, spacing scale, radii and shadows are removed, so
`bg-red-500` or `p-4` do not compile.

| Utility                             | Tokens                                                                                |
| ----------------------------------- | ------------------------------------------------------------------------------------- |
| `bg-*`, `text-*`, `border-*`…       | `color.*` — `bg-surface`, `text-fg-muted`, `bg-accent-solid`, `border-control-border` |
| `p-*`, `gap-*`, `m-*`               | `space.*` — `p-md`, `gap-sm` · `inset.*` — `p-inset-md`                               |
| `size-*`, `w-*`, `h-*`              | `size.*` — `size-icon-md`, `min-h-target-min`                                         |
| `max-w-layout-*`                    | `layout-width.*`                                                                      |
| `rounded-*`                         | `radius.*` (from the brand)                                                           |
| `shadow-*`                          | `shadow.*` (from the theme)                                                           |
| `text-*` (styles)                   | `typography.*` — `text-body-md`, `text-heading-lg`, `text-label-sm`                   |
| `font-*`                            | `font-family.*`, `font-weight.*`                                                      |
| `leading-*`, `tracking-*`, `ease-*` | `line-height.*`, `letter-spacing.*`, `easing.*`                                       |
| `sm:`, `md:`…                       | `breakpoint.*`                                                                        |
| `@xs:`, `@md:`… (container queries) | `container-query.*`, under an `@container` parent                                     |

A `text-<style>` utility applies the whole style, font family included
(Tailwind's `--text-*` theme has no font family: the Tailwind theme plugin adds
it in a `@utility` of the same name). Do not pair it with a `font-<family>`
utility: the style sets the family.

Every other token is available as a CSS variable, through Tailwind's
`(--var)` syntax: `h-(--ds-button-height-md)`, `z-(--ds-z-modal)`,
`duration-(--ds-duration-fast)`.

The template also defines:

- `focus-ring` / `focus-ring-inset` — the focus indicator (an outline, kept in
  forced colors mode);
- `target-min` — extends the hit area to 24px (WCAG 2.2, 2.5.8);
- `transition-control`, `transition-layout` and `animate-*` utilities driven by
  the duration and easing tokens;
- the `dark`, `high-contrast` and `compact` variants.

### CSS only

```css
@import "@guillaumecatel/design-tokens/css";
```

### JavaScript

```ts
import { resolver } from '@guillaumecatel/design-tokens'
import { defaults, modifiers } from '@guillaumecatel/design-tokens/modifiers'

const tokens = resolver.apply({ theme: 'dark', brand: 'alt' })
tokens['color.accent.solid'].$value // { colorSpace: 'oklch', components: [...] }

modifiers // [{ name: 'theme', attribute: 'data-theme', contexts: ['light', 'dark', 'high-contrast'], default: 'light' }, …]
```

### Figma

`@guillaumecatel/design-tokens/figma` exports the tokens as Figma variables, text
styles and effect styles, read by the Figma plugin (`apps/figma-plugin`):

| Figma                | Tokens                                                                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Variable collections | One per set and modifier: `Primitives`, `Theme`, `Brand`, `Density`, `Motion`, `Semantic`, `Components`                                            |
| Modes                | The contexts of a modifier: `Theme` has `light`, `dark` and `high-contrast`                                                                        |
| Variables            | Colors (sRGB), dimensions (px, `1rem = 16px`), numbers, durations (ms), font families and weights. An alias keeps the token it references directly |
| Text styles          | `typography.*`, bound to their font family, size, weight and letter spacing variables (the line height stays a percentage)                         |
| Effect styles        | `shadow.*`, with one color variable per layer in the `Theme` collection                                                                            |

Easings (`cubicBezier`) have no Figma equivalent. A fluid font size uses its
largest size.

## Theming

Four orthogonal modifiers, each applied with a data attribute:

| Modifier  | Contexts                         | Attribute      | System fallback                            |
| --------- | -------------------------------- | -------------- | ------------------------------------------ |
| `theme`   | `light`, `dark`, `high-contrast` | `data-theme`   | `prefers-color-scheme`, `prefers-contrast` |
| `brand`   | `bauhaus`, `alt`                 | `data-brand`   | —                                          |
| `density` | `comfortable`, `compact`         | `data-density` | —                                          |
| `motion`  | `no-preference`, `reduced`       | `data-motion`  | `prefers-reduced-motion`                   |

```html
<html data-theme="dark" data-brand="alt" data-density="compact">
```

`prefers-contrast: more` selects the high-contrast theme for a light preference
only: it is a light theme, so a dark preference keeps the dark theme.

Any element with `data-theme` is a theme root: themes can be nested. Put
`data-brand`, `data-density` and `data-motion` on a theme root or one of its
ancestors.

## Action and accent

The interface is mostly monochrome: about 80% ink on neutral surfaces.

- `color.action.*` is what people click or where they are: buttons, navigation,
  current page, selected rows. The theme reads it from `palette.action.<theme>.*`,
  which every brand defines: a neutral ink in `bauhaus`, its own teal in `alt`.
- `color.accent.*` is the touch of color: checked, in progress, picked date,
  unread, focus, logo. It never fills a button. Each brand maps it per theme in
  `palette.accent`: the color stays the same in every theme; `accent.edge` (an ink
  outline in `bauhaus`) and `accent.track` keep it readable on white.

## Source structure

```text
src/
├── foundation/          # Primitives: palette, spacing, sizes, type scale, easing, z-index
├── semantic/            # Theme-independent semantic tokens: typography styles, control and surface base
├── components/          # Component tokens, one file per family (aliases of semantic tokens)
├── brand/               # brand modifier: ink of the actions, accent ramp, radius scale, font families
├── density/             # density modifier: control sizes, surface insets
├── motion/              # motion modifier: durations
├── theme/               # theme modifier: semantic colors, shadows, focus ring width
├── tailwind.template.css
└── tokens.resolver.json # Composes the sets and modifiers
```

The three layers:

1. **Primitives** (`foundation/`) — raw scales, never used by components.
2. **Semantic** — roles: `color.fg.muted`, `color.danger.solid`,
   `control.height.md`, `typography.label.md`. Every tone (`action`,
   `accent`, `neutral`, `danger`, `warning`, `success`, `info`) has the same color roles.
3. **Component** (`components/`) — `button.height.md → {control.height.md}`.
   Override one to restyle a component family only.

## Fluid typography

A typography token with the `dev.guillaumecatel.fluid` extension grows with the
viewport, from its `min` font size at `breakpoint.sm` to its own font size at
`breakpoint.xl`:

```json
"display": {
  "$value": { "fontSize": "{font-size.6xl}", "…": "…" },
  "$extensions": { "dev.guillaumecatel.fluid": { "min": "{font-size.4xl}" } }
}
```

```css
--ds-typography-display-font-size: clamp(
  var(--ds-font-size-4xl), calc(0.5rem + 4.375vw), var(--ds-font-size-6xl)
);
```

The preferred value keeps a `rem` part, so the text still follows the browser
zoom and text size (WCAG 1.4.4), and the build fails when the largest size is
more than 2.5 times the smallest. `display`, `display-lg` and `display-xl`
are fluid; the headings and the interface text keep fixed sizes.

## Rules

`bun run build` (and `bun run check`) validates, on top of Terrazzo's lint:

- every `*.tokens.json` is referenced by the resolver;
- a token belongs to a single set or modifier (orthogonality), and every context
  of a modifier defines the same tokens;
- component tokens alias semantic tokens — never primitives. Colors and shadows
  must alias; a component-specific dimension may be a literal with a
  `$description`;
- every pair of `contrast.config.ts` meets **WCAG 2.2 AA** (4.5:1 for text, 3:1
  for UI and large text) in every theme and brand.

## Scripts

| Script                                                  | Description                                                                             |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `bun run build`                                         | Builds `dist/` and validates the tokens.                                                |
| `bun run dev`                                           | Rebuilds on change.                                                                     |
| `bun run check`                                         | Terrazzo check and lint, then `scripts/check-tokens.ts`.                                |
| `bun run test`                                          | Unit tests of the scripts' rules (`bun test`, 90 % coverage), then `check`.             |
| `bun run diff <base dist> <head dist> [components src]` | Markdown report of added, changed and removed tokens (run on every pull request by CI). |
| `bun run typecheck`                                     | Type-checks the config, plugins and scripts.                                            |
| `bun run clean`                                         | Removes generated artifacts.                                                            |

Generated files in `dist/`: `tokens.css`, `tokens.tailwind.css`, `tokens.js` /
`tokens.d.ts` (resolver of every theme × brand × density), `modifiers.js` /
`modifiers.d.ts`.

## How it is built

- `terrazzo.config.ts` — CSS permutations (one block per modifier context) and
  plugins.
- `lib/resolver.ts` — reads the resolver to know which tokens each set and
  modifier owns.
- `plugins/tailwind-theme.ts` — maps the Tailwind theme to the `--ds-*`
  variables in `@theme inline`, so utilities follow nested theme roots
  (`@terrazzo/plugin-tailwind` writes resolved values instead).
- `plugins/modifiers.ts` — emits `modifiers.js`.
- `plugins/figma.ts` — emits `figma.js`, the tokens as Figma variables and
  styles; its conversions live in `lib/figma.ts` (unit tested) and its format
  in `lib/figma-format.ts` (copied as `figma.d.ts`).
- `lib/fluid.ts` — `transform` of the CSS plugin turning fluid font sizes into
  `clamp()`, unit tested with `bun test`.
- `scripts/check-tokens.ts`, `scripts/diff-tokens.ts` — validation and diff;
  their rules live in `scripts/lib` (`token-rules.ts`, `token-diff.ts`), unit
  tested with `bun test`.

## License

[MIT](./LICENSE) © Guillaume Catel
