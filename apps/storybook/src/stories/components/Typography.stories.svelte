<script
  lang="ts"
  module
>
  import * as Heading from '@first-commit/components/heading'
  import * as Text from '@first-commit/components/text'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'

  const { Story } = defineMeta({
    title: 'Components/Text & Heading',
    parameters: {
      docs: {
        description: {
          component:
            '`Heading` decouples the document level (`level`) from the visual size (`size`). `Text` applies a text style and a tone.',
        },
      },
    },
    tags: ['autodocs', 'visual'],
  })
</script>

<Story
  name="Headings"
  play={async ({ canvas }) => {
    await expect(canvas.getAllByRole('heading')).toHaveLength(6)
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Heading level 1',
    )
  }}
>
  {#snippet template()}
    <div class="flex flex-col gap-sm">
      {#each [1, 2, 3, 4, 5, 6] as const as level (level)}
        <Heading.Root {level}>Heading level {level}</Heading.Root>
      {/each}
    </div>
  {/snippet}
</Story>

<Story name="Text">
  {#snippet template()}
    <div class="flex max-w-layout-xl flex-col gap-sm">
      {#each [
        'body-lg',
        'body-md',
        'body-sm',
        'label-md',
        'caption',
        'code-md',
      ] as const as variant (variant)}
        <Text.Root {variant}
          >{variant}: The quick brown fox jumps over the lazy dog.</Text.Root
        >
      {/each}
      {#each [
        'muted',
        'accent',
        'danger',
        'success',
        'warning',
        'info',
      ] as const as tone (tone)}
        <Text.Root {tone}>Tone {tone}: meets 4.5:1 on every surface.</Text.Root>
      {/each}
    </div>
  {/snippet}
</Story>
