<script
  lang="ts"
  module
>
  import * as Icon from '@first-commit/components/icon'
  import StarIcon from '@lucide/svelte/icons/star'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Icon.Root>

  const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const

  const { Story } = defineMeta({
    title: 'Components/Icon',
    component: Icon.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Sizes an SVG with the `size.icon.*` tokens. The icon is decorative unless it has a `label`.',
        },
      },
    },
    args: { size: 'md' },
    argTypes: {
      size: { control: 'inline-radio', options: SIZES },
      label: { control: 'text' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet star()}
  <StarIcon fill="currentColor" />
{/snippet}

{#snippet template(args: Args)}
  <Icon.Root {...args}> {@render star()} </Icon.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvasElement }) => {
    await expect(
      canvasElement.querySelector('[aria-hidden="true"]'),
    ).toBeTruthy()
  }}
/>

<Story
  name="Labelled"
  args={{ size: 'xl' }}
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('img', { name: m.icon_favorite() }),
    ).toBeVisible()
  }}
>
  {#snippet template(args)}
    <Icon.Root
      {...args}
      label={m.icon_favorite()}
    >
      {@render star()}
    </Icon.Root>
  {/snippet}
</Story>

<Story name="Sizes">
  {#snippet template(args)}
    <div class="flex items-end gap-md text-accent-fg">
      {#each SIZES as size (size)}
        <Icon.Root
          {...args}
          {size}
        >
          {@render star()}
        </Icon.Root>
      {/each}
    </div>
  {/snippet}
</Story>
