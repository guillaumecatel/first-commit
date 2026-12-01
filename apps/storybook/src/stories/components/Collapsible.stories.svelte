<script
  lang="ts"
  module
>
  import * as Collapsible from '@first-commit/components/collapsible'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Collapsible.Root>

  const { Story } = defineMeta({
    title: 'Components/Collapsible',
    component: Collapsible.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible collapsible component for showing and hiding content. Full documentation can be found at https://ark-ui.com/docs/components/collapsible',
        },
      },
    },
    args: {
      onOpenChange: fn(),
      onExitComplete: fn(),
    },
    argTypes: {},
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet template(args: Args)}
  <Collapsible.Root {...args}>
    <Collapsible.Trigger>
      <span> Trigger </span>
      <Collapsible.Indicator> Open </Collapsible.Indicator>
    </Collapsible.Trigger>
    <Collapsible.Content> Content </Collapsible.Content>
  </Collapsible.Root>
{/snippet}

<Story name="Default" />

<Story
  name="Default open"
  args={{ defaultOpen: true }}
/>

<Story
  name="Open"
  args={{ open: true }}
/>

<Story
  name="Closed"
  args={{ open: false }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Collapsed width"
  args={{ collapsedWidth: '100px' }}
/>

<Story
  name="Collapsed height"
  args={{ collapsedHeight: '100px' }}
/>
