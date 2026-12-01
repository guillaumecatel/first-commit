<script
  lang="ts"
  module
>
  import * as Button from '@first-commit/components/button'
  import * as Swap from '@first-commit/components/swap'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Swap.Root>

  const { Story } = defineMeta({
    title: 'Components/Swap',
    component: Swap.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Visual swap between two indicators, typically used inside a toggle button. Full documentation can be found at https://ark-ui.com/docs/components/swap',
        },
      },
    },
    argTypes: {
      swap: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  {let muted = $state(false)}

  <Button.Root
    type="button"
    aria-pressed={muted}
    onclick={() => (muted = !muted)}
  >
    <Swap.Root
      {...args}
      swap={args.swap ?? muted}
    >
      <Swap.Indicator type="on">Unmute</Swap.Indicator>
      <Swap.Indicator type="off">Mute</Swap.Indicator>
    </Swap.Root>
  </Button.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Mute' })

    await userEvent.click(button)

    // The indicators are swapped through presence, after the click.
    await waitFor(() => expect(button).toHaveAccessibleName('Unmute'))
  }}
/>

<Story
  name="On"
  args={{ swap: true }}
/>
