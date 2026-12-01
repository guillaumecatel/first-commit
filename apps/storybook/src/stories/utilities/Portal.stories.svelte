<script
  lang="ts"
  module
>
  import * as Portal from '@first-commit/components/portal'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, waitFor, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = Omit<ComponentProps<typeof Portal.Root>, 'children'>

  const { Story } = defineMeta({
    title: 'Utilities/Portal',
    component: Portal.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible portal component for rendering content in a different part of the DOM. Full documentation can be found at https://ark-ui.com/docs/components/portal',
        },
      },
    },
    args: {
      disabled: false,
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet template(args: Args)}
  <Portal.Root {...args}>I'm inside the portal content.</Portal.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body)

    // The content is mounted in document.body, outside the story canvas.
    await waitFor(() =>
      expect(body.getByText("I'm inside the portal content.")).toBeVisible(),
    )
    await expect(
      canvas.queryByText("I'm inside the portal content."),
    ).not.toBeInTheDocument()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
  play={async ({ canvas }) => {
    // When disabled, the content is rendered in place.
    await expect(
      canvas.getByText("I'm inside the portal content."),
    ).toBeVisible()
  }}
/>
