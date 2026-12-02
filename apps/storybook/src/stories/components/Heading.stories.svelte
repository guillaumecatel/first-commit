<script
  lang="ts"
  module
>
  import * as Heading from '@first-commit/components/heading'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Heading.Root>

  const LEVELS = [1, 2, 3, 4, 5, 6] as const
  const SIZES = ['display', '2xl', 'xl', 'lg', 'md', 'sm', 'xs'] as const

  const { Story } = defineMeta({
    title: 'Components/Heading',
    component: Heading.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Decouples the document level (`level`) from the visual size (`size`). Without `size`, the level picks its size.',
        },
      },
    },
    args: { level: 2 },
    argTypes: {
      level: { control: 'inline-radio', options: LEVELS },
      size: { control: 'select', options: SIZES },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Heading.Root {...args}>Heading</Heading.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Heading',
    )
  }}
/>

<Story
  name="Levels"
  play={async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading')).toHaveLength(6)
  }}
>
  {#snippet template(args)}
    <div class="flex flex-col gap-sm">
      {#each LEVELS as level (level)}
        <Heading.Root
          {...args}
          {level}
          >Heading level {level}</Heading.Root
        >
      {/each}
    </div>
  {/snippet}
</Story>

<Story
  name="Size independent from level"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Level 1, size sm',
    )
  }}
>
  {#snippet template(args)}
    <Heading.Root
      {...args}
      level={1}
      size="sm"
      >Level 1, size sm</Heading.Root
    >
  {/snippet}
</Story>
