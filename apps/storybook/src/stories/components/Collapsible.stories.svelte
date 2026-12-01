<script
  lang="ts"
  module
>
  import * as Collapsible from '@first-commit/components/collapsible'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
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
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet content()}
  <Collapsible.Trigger>
    <span>Toggle details</span>
    <Collapsible.Context>
      {#snippet render(collapsible)}
        <Collapsible.Indicator>
          {collapsible().open ? '−' : '+'}
        </Collapsible.Indicator>
      {/snippet}
    </Collapsible.Context>
  </Collapsible.Trigger>
  <Collapsible.Content>Content</Collapsible.Content>
{/snippet}

{#snippet template(args: Args)}
  <Collapsible.Root {...args}>{@render content()}</Collapsible.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    // The indicator is hidden from assistive technologies, so the trigger
    // name is its label alone.
    const trigger = canvas.getByRole('button', { name: 'Toggle details' })

    await userEvent.click(trigger)

    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })
    // The indicator must be phrasing content inside the trigger <button>.
    await expect(
      trigger.querySelector('[data-part="indicator"]')?.tagName,
    ).toBe('SPAN')
  }}
/>

<Story
  name="Default open"
  args={{ defaultOpen: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Collapsed height"
  args={{ collapsedHeight: '100px' }}
/>

<Story
  name="Collapsed width"
  args={{ collapsedWidth: '100px' }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Toggle details' }),
    )

    await expect(canvas.getByTestId('open')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let open = $state(false)}

    <Collapsible.Root
      {...args}
      bind:open
    >
      {@render content()}
    </Collapsible.Root>
    <output data-testid="open">{String(open)}</output>
  {/snippet}
</Story>
