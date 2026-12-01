<script
  lang="ts"
  module
>
  import * as Switch from '@first-commit/components/switch'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Switch.Root>

  const { Story } = defineMeta({
    title: 'Components/Switch',
    component: Switch.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible switch component for toggling a setting on or off. Full documentation can be found at https://ark-ui.com/docs/components/switch',
        },
      },
    },
    args: {
      onCheckedChange: fn(),
    },
    argTypes: {
      disabled: {
        control: { type: 'boolean' },
      },
      invalid: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Switch.Root {...args}>
    <Switch.Control>
      <Switch.Thumb />
    </Switch.Control>
    <Switch.Label>Notifications</Switch.Label>
    <Switch.HiddenInput />
  </Switch.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Notifications'))

    await expect(
      canvas.getByRole('checkbox', { name: 'Notifications' }),
    ).toBeChecked()
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true })
  }}
/>

<Story
  name="Checked"
  args={{ defaultChecked: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Invalid"
  args={{ invalid: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Notifications'))

    await expect(canvas.getByTestId('checked')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let checked = $state(false)}

    <Switch.Root
      {...args}
      bind:checked
    >
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Label>Notifications</Switch.Label>
      <Switch.HiddenInput />
    </Switch.Root>
    <output data-testid="checked">{String(checked)}</output>
  {/snippet}
</Story>
