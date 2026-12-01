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

Available components:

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
- **Utilities** — `portal`

Every module also exports:

- the props type of each part (`RootProps`, `TriggerProps`…);
- the Ark UI hook expected by its `RootProvider` (`useDialog`, `useSelect`…);
- the Ark UI helpers it cannot be used without: `createListCollection`
  (`select`, `combobox`, `listbox`), `useListCollection` (`combobox`),
  `createTreeCollection` (`tree-view`), `createToaster` (`toast`),
  `parseDate` (`date-picker`).

Stories and live documentation live in the `storybook` app
(`apps/storybook`).

## Adding a component

Wrap a new Ark UI component with the `svelte-component` generator:

```sh
bun run gen  # then pick "svelte-component" and the Ark UI component
```

It lists the Ark UI components not wrapped yet, reads their anatomy from the
installed Ark UI sources, and writes the module (one wrapper per part,
`styles.ts`, `context.ts`, `index.ts`) following the conventions below, with a
Storybook story skeleton in `apps/storybook`. Then compose the anatomy in the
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
- **Styles** — `styles.ts` declares one `tailwind-variants` slot per part. The
  root (and the `RootProvider`) resolves the slots and shares them through the
  styles context in `context.ts`; parts read them with `use<Component>Variants()`
  and merge the user `class` with `cx()`.
- **Roots without element** — some Ark UI roots render no element (`Dialog`,
  `Popover`, `Menu`, `Tooltip`…): they still provide the styles context, but
  take neither `class` nor `ref`.
- **Parts outside the root** — parts rendered outside of their root
  (`Checkbox.Group`, `Drawer.Indent`, `Toast.Toaster`…) cannot read the styles
  context: they resolve their own slots with `styles()`.
- **Children** — parts that render a void element or their own content
  (`HiddenInput`, `MonthSelect`…) take no children. Parts whose children take
  parameters, or that render default content without children (`ValueText`,
  `Tour.Title`, `FileUpload.ItemName`…), only forward `children` when the
  caller provides them.
- **Render-only parts** — `Context`, `ItemContext` and `Portal` render no
  element: they forward their props as is, without `class` nor `ref`.
- **Anatomy** — each module exposes the full Ark UI anatomy of the component,
  including `Context` and `RootProvider`.
