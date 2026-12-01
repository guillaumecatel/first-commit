# @first-commit/components

Svelte 5 component library of the First Commit design system.

Components wrap [Ark UI](https://ark-ui.com/docs/overview/introduction) headless
primitives: Ark UI owns behavior, state and accessibility, this package adds the
design system styles and a consistent API.

## Package status

This package is currently private and intended for use inside the First Commit monorepo.

Add it to another workspace package with:

```json
{
  "dependencies": {
    "@first-commit/components": "workspace:*"
  }
}
```

`svelte` (`^5.59.2`) is a peer dependency.

## Build

```sh
bun run build
```

[`svelte-package`](https://svelte.dev/docs/kit/packaging) copies `src/` to `dist/`
and generates the TypeScript declarations.

Other scripts:

- `bun run dev` — rebuild on change.
- `bun run typecheck` — run `svelte-check`.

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

Available components: `accordion`, `avatar`, `carousel`, `checkbox`,
`collapsible`, `date-picker` and the `portal` utility.

Every module also exports the props type of each part (`RootProps`,
`TriggerProps`…).

Stories and live documentation live in the `storybook` app
(`apps/storybook`).

## Wrapper conventions

Every part follows the same contract, so new components should too:

- **Props** — extend the Ark UI props of the part (`interface Props extends
  Collapsible.TriggerProps {}`).
- **`ref`** — declared as `$bindable(null)` and forwarded with `bind:ref`.
- **Bindable state** — roots forward every Ark UI `$bindable` prop (`open`,
  `checked`, `value`, `page`…) with `bind:`.
- **Styles** — `styles.ts` declares one `tailwind-variants` slot per part. The
  root (and the `RootProvider`) resolves the slots and shares them through the
  styles context in `context.ts`; parts read them with `use<Component>Variants()`
  and merge the user `class` with `cx()`.
- **Render-only parts** — `Context`, `ItemContext` and `Portal` render no
  element: they forward their props as is, without `class` nor `ref`.
- **Anatomy** — each module exposes the full Ark UI anatomy of the component,
  including `Context` and `RootProvider`.
