<script
  lang="ts"
  module
>
  import * as Button from '@first-commit/components/button'
  import * as Toast from '@first-commit/components/toast'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Toast.Root>

  const toaster = Toast.createToaster({
    placement: 'bottom-end',
    overlap: true,
    gap: 16,
  })

  const { Story } = defineMeta({
    title: 'Components/Toast',
    component: Toast.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible toast notifications, created imperatively through a toaster. Full documentation can be found at https://ark-ui.com/docs/components/toast',
        },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(_args: Args)}
  <Button.Root
    type="button"
    onclick={() =>
      toaster.create({
        title: 'Changes saved',
        description: 'Your profile has been updated.',
        type: 'success',
      })}
  >
    Show toast
  </Button.Root>
  <Toast.Toaster {toaster}>
    {#snippet children(toast)}
      <Toast.Root>
        <Toast.Title>{toast().title}</Toast.Title>
        <Toast.Description>{toast().description}</Toast.Description>
        <Toast.CloseTrigger>&#10005;</Toast.CloseTrigger>
      </Toast.Root>
    {/snippet}
  </Toast.Toaster>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }))

    await waitFor(() => expect(canvas.getByText('Changes saved')).toBeVisible())
  }}
/>

<Story name="With action">
  {#snippet template()}
    <Button.Root
      type="button"
      onclick={() =>
        toaster.create({
          title: 'File deleted',
          type: 'info',
          action: { label: 'Undo', onClick: () => {} },
        })}
    >
      Delete file
    </Button.Root>
    <Toast.Toaster {toaster}>
      {#snippet children(toast)}
        <Toast.Root>
          <Toast.Title>{toast().title}</Toast.Title>
          {#if toast().action}
            <Toast.ActionTrigger>{toast().action?.label}</Toast.ActionTrigger>
          {/if}
          <Toast.CloseTrigger>&#10005;</Toast.CloseTrigger>
        </Toast.Root>
      {/snippet}
    </Toast.Toaster>
  {/snippet}
</Story>
