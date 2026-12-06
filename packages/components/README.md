# @first-commit/components

Svelte 5 component library of the First Commit design system.

Components wrap [Ark UI](https://ark-ui.com/docs/overview/introduction) headless
primitives: Ark UI owns behavior, state and accessibility, this package adds the
design system styles and a consistent API. Every style comes from
[`@first-commit/design-tokens`](../design-tokens): changing a token restyles the
components, in every theme.

## Package status

This package is **internal**: it is private, not published, and has no build
step. Workspaces consume its TypeScript and Svelte sources directly (`exports`
point to `src/`), and their own bundler (Vite, SvelteKit) compiles them.

Add it to another workspace package with:

```json
{
  "dependencies": {
    "@first-commit/components": "workspace:*"
  }
}
```

`svelte` (`^5.59.2`) is a peer dependency. The application must load the
design tokens' Tailwind theme and scan the components:

```css
@import "@first-commit/design-tokens/tailwind.css";
@source "../node_modules/@first-commit/components";
```

## Scripts

- `bun run typecheck` — run `svelte-check`.
- `bun run test` — unit tests of the scripts, export map check and style check
  (see [Styling rules](#styling-rules)).
- `bun run test:unit` — unit tests of the style and export rules
  (`scripts/lib`) only.
- `bun run sync:exports` — regenerate the `exports` map from `src/`.

Publishing it would mean adding a `svelte-package` build and pointing the
`exports` to `dist/`: the components rely on nothing else from the monorepo
than the design tokens.

## Icons

The components ship no icons and accept any SVG: `Icon.Root` sizes its child
`<svg>` with the `size.icon.*` tokens, and buttons, badges and indicators size
nested SVGs themselves. The stories and examples use
[Lucide](https://lucide.dev/guide/packages/lucide-svelte) (`@lucide/svelte`),
imported per icon:

```svelte
<script lang="ts">
  import * as Icon from '@first-commit/components/icon'
  import BellIcon from '@lucide/svelte/icons/bell'
</script>

<Icon.Root size="sm"><BellIcon /></Icon.Root>
```

## Usage

Each component is exposed as a subpath export and follows the Ark UI compound
component anatomy:

```svelte
<script lang="ts">
  import * as Collapsible from '@first-commit/components/collapsible'

  let open = $state(false)
</script>

<Collapsible.Root bind:open>
  <Collapsible.Trigger>Toggle</Collapsible.Trigger>
  <Collapsible.Content>Content</Collapsible.Content>
</Collapsible.Root>
```

Available components:

- **Layout** — `app-shell`, `box`, `stack`, `inline`, `grid`, `container`,
  `show`
- **Navigation** — `nav`
- **Content** — `link`, `image`, `item`, `media-card`, `page-header`,
  `table`, `visually-hidden`
- **Building blocks** — `button`, `input`, `textarea`, `badge`, `card`, `text`,
  `heading`, `icon`, `spinner`, `separator`

- **Disclosure** — `accordion`, `collapsible`, `tabs`, `steps`, `toc`
- **Overlays** — `dialog`, `drawer`, `floating-panel`, `hover-card`, `menu`,
  `navigation-menu`, `popover`, `toast`, `tooltip`, `tour`
- **Forms** — `checkbox`, `combobox`, `date-picker`, `editable`, `field`,
  `fieldset`, `file-upload`, `listbox`, `number-input`, `password-input`,
  `pin-input`, `radio-group`, `rating-group`, `segment-group`, `select`,
  `slider`, `switch`, `tags-input`, `toggle`, `toggle-group`
- **Display** — `avatar`, `carousel`, `image-cropper`, `marquee`,
  `pagination`, `progress`, `qr-code`, `splitter`, `swap`, `timer`,
  `tree-view`
- **Utilities** — `portal`, `locale` (`Locale.Provider`: locale and text
  direction of the components)
- **Patterns** — `patterns/audio-player` (see [Patterns](#patterns))

Every module also exports:

- the props type of each part (`RootProps`, `TriggerProps`…);
- the Ark UI hook expected by its `RootProvider` (`useDialog`, `useSelect`…);
- the Ark UI helpers it cannot be used without: `createListCollection`
  (`select`, `combobox`, `listbox`), `useListCollection` (`combobox`),
  `createTreeCollection` (`tree-view`), `createToaster` (`toast`),
  `parseDate` (`date-picker`).

Stories and live documentation live in the `storybook` app
(`apps/storybook`).

## Variants

Roots take the variant props of their styles, shared with every part:

| Prop      | Values                                                                                | Components                                                                                                                                                                                                                                                                                                                                                               |
| --------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `size`    | `sm`, `md`, `lg`                                                                      | buttons, every field (`input`, `select`, `combobox`, `number-input`, `password-input`, `pin-input`, `tags-input`, `date-picker`, `editable`, `field`), `checkbox`, `radio-group`, `switch`, `slider`, `rating-group`, `segment-group`, `toggle`, `toggle-group`, `tabs`, `pagination`, `progress`, `dialog`, `card`, `spinner`, `avatar` (`xs`…`xl`), `icon` (`xs`…`xl`) |
| `tone`    | `accent`, `neutral`, `danger` (+ `warning`, `success`, `info` for `badge` and `text`) | `button`, `badge`, `progress`, `spinner`, `text`                                                                                                                                                                                                                                                                                                                         |
| `variant` | `solid`, `outline`, `subtle`, `ghost`                                                 | `button`, `badge`, `card`                                                                                                                                                                                                                                                                                                                                                |

Sizes follow the density (`data-density`), tones follow the theme.

```svelte
<Select.Root
  size="sm"
  {collection}
  >…</Select.Root
>
<Button.Root
  variant="outline"
  tone="danger"
  >Delete</Button.Root
>
```

Building blocks also take:

| Prop       | Component               | Effect                                                                 |
| ---------- | ----------------------- | ---------------------------------------------------------------------- |
| `truncate` | `text`                  | One line, cut with an ellipsis                                         |
| `numeric`  | `text`                  | Digits of equal width (`tabular-nums`), for times, counts and prices   |
| `mirror`   | `icon`                  | Mirrored in right-to-left text, for directional icons                  |
| `href`     | `button`                | Renders a link (`<a>`) that looks like a button; `disabled` removes it |
| `level`    | `heading`, `Card.Title` | Heading level, independent from the size                               |

## Layout

Pages are composed without markup nor classes from the layout components:

| Component   | Role                                                                   | Responsive props                       |
| ----------- | ---------------------------------------------------------------------- | -------------------------------------- |
| `box`       | Generic block: element, surface, border, padding, `container`          | `padding`, `paddingX`, `paddingY`      |
| `stack`     | Column (or row) of items with a gap                                    | `direction`, `gap`, `align`, `justify` |
| `inline`    | Row of items that wraps to new lines (a `stack` with other defaults)   | same as `stack`                        |
| `grid`      | Equal columns: as many as fit (`minItemWidth`) or a fixed count        | `columns`, `gap`                       |
| `container` | Page width and gutters                                                 | —                                      |
| `show`      | Shows its content `above` or `below` a breakpoint, in CSS only         | —                                      |
| `app-shell` | App frame: `Header`, `Body` (`Sidebar` from `lg` up, `Main`), `Footer` | —                                      |

Responsive design, from the most to the least preferred:

1. **No breakpoint** — intrinsic layouts adapt by themselves: `Grid` with
   `minItemWidth`, `Inline` wrapping, fluid `display-*` typography.
2. **Container queries** — a component adapts to the room it is given, not to
   the screen: `Box container` on the parent, `@xs:`…`@xl:` variants
   (`container-query.*` tokens) inside the component's styles.
3. **Breakpoints** — what depends on the device: page structure, gutters,
   `Show`. Breakpoint props take one value per breakpoint, mobile first:

```svelte
<Stack.Root
  direction={{ base: 'column', md: 'row' }}
  gap={{ base: 'sm', lg: 'xl' }}
  >…</Stack.Root
>
```

Everything is CSS: no `matchMedia`, so server-rendered pages (Astro) never
flash.

`app-shell` `Sidebar` takes `resizable`: a handle resizes it with the pointer
or the keyboard (arrows, Home collapses, End widens, Enter toggles). Below
`minSize` it narrows to icons (`collapsedSize`): there `Label` hides its text
visually (still read by assistive technologies) and `Expanded` hides its
content, through a container query on the sidebar. Bind `size` (rem) to keep
the width; the sidebar is interactive, so an Astro page hydrates it in an
island.

Tailwind only generates the classes written out in full in the sources, so a
responsive prop has one of two shapes (`src/utils/responsive.ts`):

- **One CSS property** (`gap`, padding, alignment, columns): one fixed class
  per breakpoint reads a CSS variable (`md:gap-(--layout-gap-md)`, listed in
  `src/recipes/layout.ts`) that the component sets inline
  (`--layout-gap-md: var(--ds-space-lg)`): `responsiveVariable()`.
- **A bundle of properties** (`Heading` `size`, a typography style): the
  component lists the class of every value at every breakpoint in its
  `styles.ts` (a `ResponsiveClasses` map): `responsive()`.

## Navigation

`nav` links the pages of an app: `Root` (a `<nav>` named by `label`), `List`,
`Item` and `Link` (an icon and a label; `current` sets
`aria-current="page"`). `layout="vertical"` is a sidebar list,
`layout="tabs"` a bottom tab bar (equal columns, icon above label); give the
same `layout` to the list and its links. With `app-shell`, a sidebar holds the
vertical list and, below `lg`, the footer holds the tabs in a `Show`.

## Content

| Component         | Parts                                                                          |
| ----------------- | ------------------------------------------------------------------------------ |
| `link`            | `Root` (`current`, `overlay`: the whole card or row is clickable)              |
| `image`           | `Root` (`ratio`, thumbnail `size`, `shape`, `bordered`; `alt` required)        |
| `item`            | `Root`, `Media`, `Content`, `Title`, `Description`, `Actions`                  |
| `media-card`      | `Root`, `Media`, `Action`, `Content`, `Title`, `Description`                   |
| `page-header`     | `Root`, `Media`, `Content`, `Eyebrow`, `Title`, `Meta`, `Actions`              |
| `table`           | `Root`, `Caption`, `Header`, `Body`, `Row`, `HeaderCell`, `Cell` (`hideBelow`) |
| `visually-hidden` | `Root`                                                                         |

Their parts need no context: each resolves its own slot of `styles.ts`, so
they also compose in an `.astro` file, where each component renders on its
own. Clickable cards and rows use one overlay `Link` (in the title) instead of
nesting links; actions sit above it (`z-(--ds-z-raised)`).

## Patterns

A component has one purpose and imports no other component of the package.
A **pattern** is a composition of components that answers a use case, with
the model it needs: `src/patterns/<name>`, imported from
`@first-commit/components/patterns/<name>`, documented in Storybook under
`Patterns/<Name>`.

- **Compound** — like a component: `Root` creates the model, `RootProvider`
  shares one created outside (`value`), `Context` renders it, and the parts
  read it from the context. The parts of a pattern are full components wired
  to the model (`AudioPlayer.PlayButton` is a `Button`), not pieces of one
  element.
- **No styles of its own** — a pattern takes the look of the components it
  composes; the layout is the app's.
- **No icons** — like the components, a pattern imports no icon set: icons
  come through the parts' children, which receive the state they depend on
  (`{#snippet children({ playing })}`).
- **Labels** — English defaults, replaced by props (`label`, `pauseLabel`,
  `labels`…) to translate them.
- **Model apart** — the logic lives in plain or `.svelte.ts` modules,
  unit tested without a DOM.
- **One way** — a pattern imports components; a component never imports a
  pattern.

| Pattern        | Parts                                                                                                                                              |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `audio-player` | `Root`, `RootProvider`, `Context`, `Playback`, `PlayButton`, `PreviousButton`, `NextButton`, `ShuffleToggle`, `RepeatButton`, `Progress`, `Volume` |

`audio-player` exports its model, `AudioPlayerState` (the list, its order,
the queue, repeat, volume) and `formatTime`. An Astro app shares one player
between islands: it creates the `AudioPlayerState`, gives it to a
`RootProvider` in each island, and renders `Playback` once. `Playback`
advances the playback of the tracks without media (`src`), by the second.

## Styling rules

- Styles only use design tokens: semantic utilities (`bg-surface-raised`,
  `text-fg-muted`, `p-md`, `text-label-md`) and component tokens through CSS
  variables (`h-(--ds-input-height-md)`, `rounded-(--ds-popover-radius)`).
- Shared looks come from the recipes in `src/recipes` (also exported as
  `@first-commit/components/recipes`): `button`, `trigger`, `iconTrigger`,
  `input`, `textarea`, `popover`, `listContent`, `listItem`, `backdrop`,
  `label`, `helperText`, `errorText`…
- States use the Ark UI data attributes (`data-[state=checked]:`,
  `data-highlighted:`, `data-disabled:`, `data-invalid:`).
- Focus uses `focus-visible:focus-ring` (or `data-focus-visible:focus-ring`
  when Ark UI forwards focus to a hidden input).
- Small controls use `target-min` so their hit area reaches 24px.

`bun run check:styles` (`scripts/check-styles.ts`, rules in
`scripts/lib/style-rules.ts`) enforces them: every class of
`styles.ts` and the recipes must compile against the token theme (no typo, no
removed token), arbitrary values cannot hard-code colors or lengths, CSS
variables must be existing `--ds-*` tokens or Ark UI runtime variables, and
numeric utilities (`opacity-50`, `z-10`) are rejected. It also resolves every
recipe with every combination of variants and rejects two classes setting the
same property in the same state (`border-transparent` + `border-accent-border`):
`tailwind-variants/lite` does not merge classes, so the winner would depend on
Tailwind's output order.

## Accessibility checklist

Every story runs its play function and axe in the light, dark and high-contrast
themes. Before adding or changing a component, check:

- **Keyboard** — every interaction works with the keyboard; a play function
  covers the main path.
- **Name** — every interactive part has an accessible name.
- **Focus** — the focused part shows the focus ring.
- **Contrast** — text uses `text-fg*`, `text-<tone>-fg` or
  `text-<tone>-on-solid`; a new color pair is added to
  `packages/design-tokens/contrast.config.ts`.
- **States** — hover, checked, disabled and invalid use the state tokens;
  disabled labels stay readable (`text-fg-muted`).
- **Target size** — small controls use `target-min`.
- **Motion** — animations use the duration tokens (0 for reduced motion).

## Adding a component

Wrap a new Ark UI component with the `svelte-component` generator:

```sh
bun run gen  # then pick "svelte-component" and the Ark UI component
```

It lists the Ark UI components not wrapped yet, reads their anatomy from the
installed Ark UI sources, and writes the module (one wrapper per part,
`styles.ts` with a `size` variant, `context.ts`, `index.ts`) following the
conventions below, with a Storybook story skeleton (size control, accessibility
checklist, play function) in `apps/storybook`. Then compose the anatomy in the
story, add variants and play functions, and review the generated parts: a part
rendered outside of its root must be added to `STANDALONE_PARTS`, and a helper
the module needs to `EXTRA_EXPORTS`, in `turbo/generators/svelte-component.ts`.

## Wrapper conventions

Every part follows the same contract, so new components should too:

- **Props** — extend the Ark UI props of the part (`interface Props extends
  Collapsible.TriggerProps {}`).
- **`ref`** — declared as `$bindable(null)` and forwarded with `bind:ref`.
- **Bindable state** — roots forward every Ark UI `$bindable` prop (`open`,
  `checked`, `value`, `page`…) with `bind:`.
- **Styles** — `styles.ts` declares one `tailwind-variants` slot per part and
  the variants. The root (and the `RootProvider`) takes the variant props,
  resolves the slots with `$derived` and shares them through the styles context
  in `context.ts` (a getter, so parts follow prop changes); parts read them with
  `use<Component>Variants()` and merge the user `class` with `cx()`.
- **Roots without element** — some Ark UI roots render no element (`Dialog`,
  `Popover`, `Menu`, `Tooltip`…): they still provide the styles context, but
  take neither `class` nor `ref`.
- **Parts outside the root** — parts rendered outside of their root
  (`Checkbox.Group`, `Drawer.Indent`, `Toast.Toaster`…) cannot read the styles
  context: they resolve their own slots with `styles()`.
- **Parts without root** — an Astro page renders each component on its own,
  so a part written in an `.astro` file never sees its root's context. Parts
  whose styles do not depend on the root's variants fall back to the default
  styles (`hasContext`): `Card.Header`, `Card.Title`… work in Astro. Parts
  that need their root's state (every Ark UI component) belong to a Svelte
  island.
- **Children** — parts that render a void element or their own content
  (`HiddenInput`, `MonthSelect`…) take no children. Parts whose children take
  parameters, or that render default content without children (`ValueText`,
  `Tour.Title`, `FileUpload.ItemName`…), only forward `children` when the
  caller provides them.
- **Render-only parts** — `Context`, `ItemContext` and `Portal` render no
  element: they forward their props as is, without `class` nor `ref`.
- **Anatomy** — each module exposes the full Ark UI anatomy of the component,
  including `Context` and `RootProvider`.
