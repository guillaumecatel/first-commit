<script
  lang="ts"
  module
>
  import * as Popover from '@first-commit/components/popover'
  import * as Portal from '@first-commit/components/portal'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Popover.Root>

  const { Story } = defineMeta({
    title: 'Components/Popover',
    component: Popover.Root,
    parameters: {
      docs: {
        description: {
          component:
            'An overlay that displays additional information or options when triggered.',
        },
      },
    },
    args: {
      onOpenChange: fn(),
    },
    argTypes: {
      modal: {
        control: { type: 'boolean' },
      },
      closeOnEscape: {
        control: { type: 'boolean' },
      },
      closeOnInteractOutside: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet content()}
  <Portal.Root>
    <Popover.Positioner>
      <Popover.Content>
        <Popover.Arrow>
          <Popover.ArrowTip />
        </Popover.Arrow>
        <Popover.Title>Share</Popover.Title>
        <Popover.Description
          >Invite people to this project.</Popover.Description
        >
        <Popover.CloseTrigger aria-label="Close"
          ><XIcon /></Popover.CloseTrigger
        >
      </Popover.Content>
    </Popover.Positioner>
  </Portal.Root>
{/snippet}

{#snippet template(args: Args)}
  <Popover.Root {...args}>
    <Popover.Trigger>
      Share
      <Popover.Indicator aria-hidden="true"
        ><ChevronDownIcon /></Popover.Indicator
      >
    </Popover.Trigger>
    {@render content()}
  </Popover.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    const trigger = canvas.getByRole('button', { name: 'Share' })

    await userEvent.click(trigger)

    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(
      await body.findByRole('dialog', { name: 'Share' }),
    ).toBeVisible()
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })
  }}
/>

<Story
  name="Placement"
  args={{ positioning: { placement: 'right' } }}
/>

<Story
  name="Modal"
  args={{ modal: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Share' }))

    await expect(canvas.getByTestId('open')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let open = $state(false)}

    <Popover.Root
      {...args}
      bind:open
    >
      <Popover.Trigger>Share</Popover.Trigger>
      {@render content()}
    </Popover.Root>
    <output data-testid="open">{String(open)}</output>
  {/snippet}
</Story>
