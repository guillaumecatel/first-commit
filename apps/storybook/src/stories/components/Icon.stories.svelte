<script
  lang="ts"
  module
>
  import * as Icon from '@first-commit/components/icon'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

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
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path
      d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"
    />
  </svg>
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
  args={{ label: 'Favorite', size: 'xl' }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Favorite' })).toBeVisible()
  }}
/>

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
