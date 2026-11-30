<script
  lang="ts"
  module
>
  import * as Checkbox from '@first-commit/components/checkbox'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Checkbox.Root>

  const { Story } = defineMeta({
    title: 'Components/Checkbox',
    component: Checkbox.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible checkbox component for selecting options. Full documentation can be found at https://ark-ui.com/docs/components/checkbox',
        },
      },
    },
    args: {
      onCheckedChange: fn(),
    },
    argTypes: {},
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet template(args: Args)}
  <Checkbox.Root {...args}>
    <Checkbox.Control>
      <Checkbox.Indicator />
    </Checkbox.Control>
    <Checkbox.Label>Label</Checkbox.Label>
    <Checkbox.HiddenInput />
  </Checkbox.Root>
{/snippet}

<Story name="Default" />

<Story
  name="Checked"
  args={{ checked: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
<Story
  name="Checked and Disabled"
  args={{ checked: true, disabled: true }}
/>

<Story
  name="Indeterminate"
  args={{ checked: 'indeterminate' }}
/>

<Story
  name="Disabled and Indeterminate"
  args={{ checked: 'indeterminate', disabled: true }}
/>

<Story
  name="Invalid"
  args={{ invalid: true }}
/>
