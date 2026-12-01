<script
  lang="ts"
  module
>
  import * as Avatar from '@first-commit/components/avatar'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Avatar.Root>

  const { Story } = defineMeta({
    title: 'Components/Avatar',
    component: Avatar.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible avatar component for displaying user profile images. Full documentation can be found at https://ark-ui.com/docs/components/avatar',
        },
      },
    },
    args: {
      onStatusChange: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet avatar(args: Args, src: string)}
  <Avatar.Root {...args}>
    <Avatar.Image
      {src}
      alt="Jane Doe"
    />
    <Avatar.Fallback>JD</Avatar.Fallback>
  </Avatar.Root>
{/snippet}

{#snippet template(args: Args)}
  {@render avatar(args, '/images/avatar.svg')}
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas }) => {
    await waitFor(() =>
      expect(args.onStatusChange).toHaveBeenCalledWith({ status: 'loaded' }),
    )
    await expect(canvas.getByRole('img', { name: 'Jane Doe' })).toBeVisible()
  }}
/>

<Story
  name="Fallback"
  play={async ({ args, canvas }) => {
    await waitFor(() =>
      expect(args.onStatusChange).toHaveBeenCalledWith({ status: 'error' }),
    )
    await expect(canvas.getByText('JD')).toBeVisible()
  }}
>
  {#snippet template(args)}
    {@render avatar(args, '/images/missing.png')}
  {/snippet}
</Story>
