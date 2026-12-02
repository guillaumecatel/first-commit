<script
  lang="ts"
  module
>
  import * as Toggle from '@first-commit/components/toggle'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Toggle.Root>

  const { Story } = defineMeta({
    title: 'Components/Toggle',
    component: Toggle.Root,
    parameters: {
      docs: {
        description: {
          component: 'A two-state button that can be toggled on or off.',
        },
      },
    },
    args: {
      onPressedChange: fn(),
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
  <Toggle.Root
    aria-label="Bold"
    {...args}
  >
    <Toggle.Indicator>
      B
      {#snippet fallback()}
        b
      {/snippet}
    </Toggle.Indicator>
  </Toggle.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('button', { name: 'Bold' })

    await userEvent.click(toggle)

    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await expect(args.onPressedChange).toHaveBeenCalledWith(true)
  }}
/>

<Story
  name="Pressed"
  args={{ defaultPressed: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Bold' }))

    await expect(canvas.getByTestId('pressed')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let pressed = $state(false)}

    <Toggle.Root
      aria-label="Bold"
      {...args}
      bind:pressed
    >
      B
    </Toggle.Root>
    <output data-testid="pressed">{String(pressed)}</output>
  {/snippet}
</Story>
