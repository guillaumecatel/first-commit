<script
  lang="ts"
  module
>
  import { modifiers } from '@guillaumecatel/design-tokens/modifiers'
  import * as Badge from '@guillaumecatel/svelte/components/badge'
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Card from '@guillaumecatel/svelte/components/card'
  import * as Field from '@guillaumecatel/svelte/components/field'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, waitFor } from 'storybook/test'

  const { Story } = defineMeta({
    title: 'Foundations/Themes',
    parameters: {
      docs: {
        description: {
          component:
            'Each modifier is applied with a data attribute on a theme root (`<html>` by default): `data-theme`, `data-brand`, `data-density`, `data-motion`. Nested theme roots are supported: put `data-theme` on any element, with `data-brand` / `data-density` on the same element or an ancestor.',
        },
      },
    },
    tags: ['visual'],
  })
</script>

{#snippet sample()}
  <Card.Root class="max-w-layout-sm">
    <Card.Header>
      <Card.Title>Invite your team</Card.Title>
      <Card.Description>They will get an email with a link.</Card.Description>
    </Card.Header>
    <Card.Body>
      <Field.Root>
        <Field.Label>Email</Field.Label>
        <Field.Input placeholder="name@company.com" />
      </Field.Root>
      <div class="flex gap-2xs">
        <Badge.Root tone="success">Active</Badge.Root>
        <Badge.Root tone="warning">Pending</Badge.Root>
        <Badge.Root tone="danger">Expired</Badge.Root>
      </div>
    </Card.Body>
    <Card.Footer>
      <Button.Root
        variant="ghost"
        tone="neutral"
        >Cancel</Button.Root
      >
      <Button.Root>Send invite</Button.Root>
    </Card.Footer>
  </Card.Root>
{/snippet}

<Story
  name="Current theme"
  play={async ({ globals }) => {
    // The toolbar globals are applied as data attributes on <html>.
    const root = document.documentElement
    await waitFor(() => {
      for (const { name, attribute } of modifiers) {
        expect(root.getAttribute(attribute)).toBe(globals[name])
      }
    })
  }}
>
  {#snippet template()}
    {@render sample()}
  {/snippet}
</Story>

<Story name="Nested theme roots">
  {#snippet template()}
    <div class="grid gap-lg md:grid-cols-2">
      {#each [
        { theme: 'light', brand: 'bauhaus', density: 'comfortable' },
        { theme: 'dark', brand: 'alt', density: 'compact' },
      ] as root (root.theme)}
        <section
          data-theme={root.theme}
          data-brand={root.brand}
          data-density={root.density}
          aria-label={`${root.theme}, ${root.brand} brand, ${root.density}`}
          class="flex flex-col gap-sm rounded-lg bg-bg-canvas p-lg text-fg"
        >
          <p class="text-caption text-fg-muted">
            data-theme="{root.theme}" data-brand="{root.brand}" data-density="{root.density}"
          </p>
          {@render sample()}
        </section>
      {/each}
    </div>
  {/snippet}
</Story>
