<script
  lang="ts"
  module
>
  import * as HoverCard from '@first-commit/components/hover-card'
  import * as Portal from '@first-commit/components/portal'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof HoverCard.Root>

  const { Story } = defineMeta({
    title: 'Components/HoverCard',
    component: HoverCard.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Card previewing content available behind a link, shown on hover or focus. Full documentation can be found at https://ark-ui.com/docs/components/hover-card',
        },
      },
    },
    args: {
      onOpenChange: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <HoverCard.Root {...args}>
    <HoverCard.Trigger>@ark-ui</HoverCard.Trigger>
    <Portal.Root>
      <HoverCard.Positioner>
        <HoverCard.Content>
          <HoverCard.Arrow>
            <HoverCard.ArrowTip />
          </HoverCard.Arrow>
          Headless UI components for JS frameworks.
        </HoverCard.Content>
      </HoverCard.Positioner>
    </Portal.Root>
  </HoverCard.Root>
{/snippet}

<Story
  name="Default"
  args={{ openDelay: 0, closeDelay: 0 }}
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.hover(canvas.getByRole('button', { name: '@ark-ui' }))

    await expect(
      await body.findByText('Headless UI components for JS frameworks.'),
    ).toBeVisible()
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })
  }}
/>

<Story
  name="Delays"
  args={{ openDelay: 700, closeDelay: 300 }}
/>

<Story
  name="Open"
  args={{ defaultOpen: true }}
/>
