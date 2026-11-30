<script
  lang="ts"
  module
>
  import * as Avatar from '@first-commit/components/avatar'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { fn } from 'storybook/test'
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
    argTypes: {},
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet template(args: Args)}
  <Avatar.Root {...args}>
    <Avatar.Image
      src="https://via.placeholder.com/150"
      alt="User Avatar"
    />
    <Avatar.Fallback> U </Avatar.Fallback>
  </Avatar.Root>
{/snippet}

<Story name="Default" />
