<script
  lang="ts"
  module
>
  import * as Portal from '@first-commit/components/portal'
  import * as Tooltip from '@first-commit/components/tooltip'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Tooltip.Root>

  const { Story } = defineMeta({
    title: 'Components/Tooltip',
    component: Tooltip.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible tooltip describing a control on hover or focus. Full documentation can be found at https://ark-ui.com/docs/components/tooltip',
        },
      },
    },
    args: {
      onOpenChange: fn(),
    },
    argTypes: {
      interactive: {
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
  <Tooltip.Root {...args}>
    <Tooltip.Trigger>Save</Tooltip.Trigger>
    <Portal.Root>
      <Tooltip.Positioner>
        <Tooltip.Content>
          <Tooltip.Arrow>
            <Tooltip.ArrowTip />
          </Tooltip.Arrow>
          Save your changes
        </Tooltip.Content>
      </Tooltip.Positioner>
    </Portal.Root>
  </Tooltip.Root>
{/snippet}

<Story
  name="Default"
  args={{ openDelay: 0, closeDelay: 0 }}
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    const trigger = canvas.getByRole('button', { name: 'Save' })

    await userEvent.hover(trigger)

    await expect(await body.findByRole('tooltip')).toHaveTextContent(
      'Save your changes',
    )
    await expect(trigger).toHaveAccessibleDescription('Save your changes')
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })
  }}
/>

<Story
  name="Placement"
  args={{ openDelay: 0, positioning: { placement: 'right' } }}
/>

<Story
  name="Interactive"
  args={{ openDelay: 0, interactive: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>
