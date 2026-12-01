<script
  lang="ts"
  module
>
  import * as Tabs from '@first-commit/components/tabs'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Tabs.Root>

  const { Story } = defineMeta({
    title: 'Components/Tabs',
    component: Tabs.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible tabs component for switching between related views. Full documentation can be found at https://ark-ui.com/docs/components/tabs',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onFocusChange: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['horizontal', 'vertical'],
      },
      activationMode: {
        control: { type: 'radio' },
        options: ['automatic', 'manual'],
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet tabs(args: Args)}
  <Tabs.Root {...args}>
    <Tabs.List aria-label="Account settings">
      <Tabs.Trigger value="account">Account</Tabs.Trigger>
      <Tabs.Trigger value="password">Password</Tabs.Trigger>
      <Tabs.Trigger
        value="billing"
        disabled
      >
        Billing
      </Tabs.Trigger>
      <Tabs.Indicator />
    </Tabs.List>
    <Tabs.Content value="account">Manage your account details.</Tabs.Content>
    <Tabs.Content value="password">Change your password.</Tabs.Content>
    <Tabs.Content value="billing">Review your invoices.</Tabs.Content>
  </Tabs.Root>
{/snippet}

{#snippet template(args: Args)}
  {@render tabs(args)}
{/snippet}

<Story
  name="Default"
  args={{ defaultValue: 'account' }}
  play={async ({ args, canvas, userEvent }) => {
    const password = canvas.getByRole('tab', { name: 'Password' })

    await userEvent.click(password)

    await expect(password).toHaveAttribute('aria-selected', 'true')
    // Panels are labelled by their tab; the previous one may still be
    // exposed while its presence exits.
    await expect(
      canvas.getByRole('tabpanel', { name: 'Password' }),
    ).toHaveTextContent('Change your password.')
    await expect(args.onValueChange).toHaveBeenCalledWith({ value: 'password' })
  }}
/>

<Story
  name="Vertical"
  args={{ defaultValue: 'account', orientation: 'vertical' }}
/>

<Story
  name="Manual activation"
  args={{ defaultValue: 'account', activationMode: 'manual' }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Password' }))

    await expect(canvas.getByTestId('value')).toHaveTextContent('password')
  }}
>
  {#snippet template(args)}
    {let value = $state<string | null>('account')}

    <Tabs.Root
      {...args}
      bind:value
    >
      <Tabs.List aria-label="Account settings">
        <Tabs.Trigger value="account">Account</Tabs.Trigger>
        <Tabs.Trigger value="password">Password</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="account">Manage your account details.</Tabs.Content>
      <Tabs.Content value="password">Change your password.</Tabs.Content>
    </Tabs.Root>
    <output data-testid="value">{value}</output>
  {/snippet}
</Story>
