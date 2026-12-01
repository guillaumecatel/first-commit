<script
  lang="ts"
  module
>
  import * as PinInput from '@first-commit/components/pin-input'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof PinInput.Root>

  const { Story } = defineMeta({
    title: 'Components/PinInput',
    component: PinInput.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible input for one-time codes and PINs. Full documentation can be found at https://ark-ui.com/docs/components/pin-input',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onValueComplete: fn(),
    },
    argTypes: {
      type: {
        control: { type: 'radio' },
        options: ['numeric', 'alphanumeric', 'alphabetic'],
      },
      mask: {
        control: { type: 'boolean' },
      },
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <PinInput.Root {...args}>
    <PinInput.Label>Verification code</PinInput.Label>
    <PinInput.Control>
      {#each [0, 1, 2, 3] as index (index)}
        <PinInput.Input {index} />
      {/each}
    </PinInput.Control>
    <PinInput.HiddenInput />
  </PinInput.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getAllByRole('textbox')[0])
    await userEvent.keyboard('1234')

    await expect(args.onValueComplete).toHaveBeenCalledWith(
      expect.objectContaining({ valueAsString: '1234' }),
    )
  }}
/>

<Story
  name="Masked"
  args={{ mask: true }}
/>

<Story
  name="Alphanumeric"
  args={{ type: 'alphanumeric' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
