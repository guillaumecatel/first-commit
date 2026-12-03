<script
  lang="ts"
  module
>
  import * as Badge from '@first-commit/components/badge'
  import CircleAlertIcon from '@lucide/svelte/icons/circle-alert'
  import CircleCheckIcon from '@lucide/svelte/icons/circle-check'
  import SparklesIcon from '@lucide/svelte/icons/sparkles'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Badge.Root>

  const TONES = [
    'accent',
    'neutral',
    'danger',
    'warning',
    'success',
    'info',
  ] as const
  const VARIANTS = ['solid', 'subtle', 'outline'] as const

  const { Story } = defineMeta({
    title: 'Components/Badge',
    component: Badge.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Short status or count. Every tone meets 4.5:1 in every variant and theme.',
        },
      },
    },
    args: { variant: 'subtle', tone: 'neutral', size: 'md' },
    argTypes: {
      variant: { control: 'inline-radio', options: VARIANTS },
      tone: { control: 'inline-radio', options: TONES },
      size: { control: 'inline-radio', options: ['sm', 'md'] },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Badge.Root {...args}>Beta</Badge.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByText('Beta')).toBeVisible()
  }}
/>

<Story name="All tones">
  {#snippet template(args)}
    <div class="flex flex-col gap-sm">
      {#each VARIANTS as variant (variant)}
        <div class="flex flex-wrap gap-xs">
          {#each TONES as tone (tone)}
            <Badge.Root
              {...args}
              {variant}
              {tone}
              >{tone}</Badge.Root
            >
          {/each}
        </div>
      {/each}
    </div>
  {/snippet}
</Story>

<Story
  name="With icon"
  play={async ({ canvas }) => {
    await expect(canvas.getByText('Paid')).toBeVisible()
  }}
>
  {#snippet template(args)}
    <div class="flex flex-wrap items-center gap-xs">
      <Badge.Root
        {...args}
        tone="accent"
        ><SparklesIcon />New</Badge.Root
      >
      <Badge.Root
        {...args}
        tone="success"
        ><CircleCheckIcon />Paid</Badge.Root
      >
      <Badge.Root
        {...args}
        tone="danger"
        size="sm"
        ><CircleAlertIcon />Overdue</Badge.Root
      >
    </div>
  {/snippet}
</Story>
