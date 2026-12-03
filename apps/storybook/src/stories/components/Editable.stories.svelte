<script
  lang="ts"
  module
>
  import * as Editable from '@first-commit/components/editable'
  import CheckIcon from '@lucide/svelte/icons/check'
  import PencilIcon from '@lucide/svelte/icons/pencil'
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Editable.Root>

  const { Story } = defineMeta({
    title: 'Components/Editable',
    component: Editable.Root,
    parameters: {
      docs: {
        description: {
          component: 'A component that allows users to edit text in place.',
        },
      },
      // zag sets aria-label (and aria-readonly, aria-disabled) on the preview
      // <span>, which has no role: an upstream Ark UI / zag issue, not ours.
      a11y: {
        config: { rules: [{ id: 'aria-prohibited-attr', enabled: false }] },
      },
    },
    args: {
      onValueChange: fn(),
      onValueCommit: fn(),
      onValueRevert: fn(),
    },
    argTypes: {
      activationMode: {
        control: { type: 'radio' },
        options: ['focus', 'dblclick', 'click', 'none'],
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
  <Editable.Root {...args}>
    <Editable.Label>Title</Editable.Label>
    <Editable.Area>
      <Editable.Input />
      <Editable.Preview />
    </Editable.Area>
    <Editable.Context>
      {#snippet render(editable)}
        <Editable.Control>
          {#if editable().editing}
            <Editable.SubmitTrigger><CheckIcon />Submit</Editable.SubmitTrigger>
            <Editable.CancelTrigger><XIcon />Cancel</Editable.CancelTrigger>
          {:else}
            <Editable.EditTrigger><PencilIcon />Edit</Editable.EditTrigger>
          {/if}
        </Editable.Control>
      {/snippet}
    </Editable.Context>
  </Editable.Root>
{/snippet}

<Story
  name="Default"
  args={{ defaultValue: 'Untitled', placeholder: 'Enter a title' }}
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'edit' }))

    const input = canvas.getByRole('textbox', { name: 'Title' })
    // zag focuses and selects the input once editing starts.
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.clear(input)
    await userEvent.type(input, 'Roadmap')
    await userEvent.click(canvas.getByRole('button', { name: 'submit' }))

    await expect(args.onValueCommit).toHaveBeenCalledWith({ value: 'Roadmap' })
  }}
/>

<Story
  name="Double click activation"
  args={{ defaultValue: 'Untitled', activationMode: 'dblclick' }}
/>

<Story
  name="Disabled"
  args={{ defaultValue: 'Untitled', disabled: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'edit' }))
    const input = canvas.getByRole('textbox', { name: 'Title' })
    await waitFor(() => expect(input).toHaveFocus())
    await userEvent.type(input, '!')

    await expect(canvas.getByTestId('value')).toHaveTextContent('Draft!')
  }}
>
  {#snippet template(args)}
    {let value = $state('Draft')}

    <Editable.Root
      {...args}
      bind:value
    >
      <Editable.Label>Title</Editable.Label>
      <Editable.Area>
        <Editable.Input />
        <Editable.Preview />
      </Editable.Area>
      <Editable.Control>
        <Editable.EditTrigger><PencilIcon />Edit</Editable.EditTrigger>
      </Editable.Control>
    </Editable.Root>
    <output data-testid="value">{value}</output>
  {/snippet}
</Story>
