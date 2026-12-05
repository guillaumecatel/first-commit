<script
  lang="ts"
  module
>
  import * as Text from '@first-commit/components/text'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Text.Root>

  const VARIANTS = [
    'body-lg',
    'body-md',
    'body-sm',
    'action-lg',
    'action-md',
    'action-sm',
    'label-lg',
    'label-md',
    'label-sm',
    'caption',
    'code-md',
    'code-sm',
  ] as const
  const TONES = [
    'default',
    'muted',
    'subtle',
    'accent',
    'danger',
    'warning',
    'success',
    'info',
  ] as const

  const { Story } = defineMeta({
    title: 'Components/Text',
    component: Text.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Applies a text style and a tone. Every tone meets 4.5:1 on every surface.',
        },
      },
    },
    args: { as: 'p', variant: 'body-md', tone: 'default' },
    argTypes: {
      as: {
        control: 'select',
        options: ['p', 'span', 'div', 'label', 'strong', 'em', 'small', 'code'],
      },
      variant: { control: 'select', options: VARIANTS },
      tone: { control: 'select', options: TONES },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Text.Root {...args}>{m.text_pangram()}</Text.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByText(m.text_pangram())).toBeVisible()
  }}
/>

<Story name="Variants">
  {#snippet template(args)}
    <div class="flex max-w-layout-xl flex-col gap-sm">
      {#each VARIANTS as variant (variant)}
        <Text.Root
          {...args}
          {variant}
          >{variant}: The quick brown fox jumps over the lazy dog.</Text.Root
        >
      {/each}
    </div>
  {/snippet}
</Story>

<Story name="Tones">
  {#snippet template(args)}
    <div class="flex max-w-layout-xl flex-col gap-sm">
      {#each TONES as tone (tone)}
        <Text.Root
          {...args}
          {tone}
          >{m.text_tone({ tone })}</Text.Root
        >
      {/each}
    </div>
  {/snippet}
</Story>
