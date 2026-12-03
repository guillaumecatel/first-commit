<script
  lang="ts"
  module
>
  import * as Dialog from '@first-commit/components/dialog'
  import * as Portal from '@first-commit/components/portal'
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, waitFor, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Dialog.Root>

  const { Story } = defineMeta({
    title: 'Components/Dialog',
    component: Dialog.Root,
    parameters: {
      docs: {
        description: {
          component: 'A modal window that appears on top of the main content.',
        },
      },
    },
    args: {
      onOpenChange: fn(),
      onEscapeKeyDown: fn(),
      onInteractOutside: fn(),
    },
    argTypes: {
      role: {
        control: { type: 'radio' },
        options: ['dialog', 'alertdialog'],
      },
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
    <Dialog.Backdrop />
    <Dialog.Positioner>
      <Dialog.Content>
        <Dialog.Title>Edit profile</Dialog.Title>
        <Dialog.Description
          >Update your name and email address.</Dialog.Description
        >
        <Dialog.CloseTrigger aria-label="Close"><XIcon /></Dialog.CloseTrigger>
      </Dialog.Content>
    </Dialog.Positioner>
  </Portal.Root>
{/snippet}

{#snippet template(args: Args)}
  <Dialog.Root {...args}>
    <Dialog.Trigger>Open dialog</Dialog.Trigger>
    {@render content()}
  </Dialog.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))

    const dialog = await body.findByRole('dialog', { name: 'Edit profile' })
    await expect(dialog).toHaveAccessibleDescription(
      'Update your name and email address.',
    )
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })

    await userEvent.click(body.getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
  }}
/>

<Story
  name="Alert dialog"
  args={{ role: 'alertdialog' }}
/>

<Story
  name="Non modal"
  args={{ modal: false, closeOnInteractOutside: false }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open dialog' }))

    await expect(canvas.getByTestId('open')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let open = $state(false)}

    <Dialog.Root
      {...args}
      bind:open
    >
      <Dialog.Trigger>Open dialog</Dialog.Trigger>
      {@render content()}
    </Dialog.Root>
    <output data-testid="open">{String(open)}</output>
  {/snippet}
</Story>
