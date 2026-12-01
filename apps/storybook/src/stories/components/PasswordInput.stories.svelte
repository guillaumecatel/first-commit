<script
  lang="ts"
  module
>
  import * as PasswordInput from '@first-commit/components/password-input'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof PasswordInput.Root>

  const { Story } = defineMeta({
    title: 'Components/PasswordInput',
    component: PasswordInput.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible password input with a visibility toggle. Full documentation can be found at https://ark-ui.com/docs/components/password-input',
        },
      },
    },
    args: {
      onVisibilityChange: fn(),
    },
    argTypes: {
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <PasswordInput.Root {...args}>
    <PasswordInput.Label>Password</PasswordInput.Label>
    <PasswordInput.Control>
      <PasswordInput.Input />
      <PasswordInput.VisibilityTrigger>
        <PasswordInput.Indicator>
          Hide
          {#snippet fallback()}
            Show
          {/snippet}
        </PasswordInput.Indicator>
      </PasswordInput.VisibilityTrigger>
    </PasswordInput.Control>
  </PasswordInput.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText('Password')

    await expect(input).toHaveAttribute('type', 'password')
    await userEvent.click(canvas.getByRole('button'))

    await expect(input).toHaveAttribute('type', 'text')
    await expect(args.onVisibilityChange).toHaveBeenCalledWith({
      visible: true,
    })
  }}
/>

<Story
  name="Visible"
  args={{ defaultVisible: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText('Password'), 'secret')

    await expect(canvas.getByTestId('length')).toHaveTextContent('6')
  }}
>
  {#snippet template(args)}
    {let value = $state('')}

    <PasswordInput.Root {...args}>
      <PasswordInput.Label>Password</PasswordInput.Label>
      <PasswordInput.Control>
        <PasswordInput.Input bind:value />
        <PasswordInput.VisibilityTrigger>
          <PasswordInput.Indicator>
            Hide
            {#snippet fallback()}
              Show
            {/snippet}
          </PasswordInput.Indicator>
        </PasswordInput.VisibilityTrigger>
      </PasswordInput.Control>
    </PasswordInput.Root>
    <output data-testid="length">{value.length}</output>
  {/snippet}
</Story>
