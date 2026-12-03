<script
  lang="ts"
  module
>
  import * as Tour from '@first-commit/components/tour'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, waitFor, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'
  import TourExample from '../../helpers/TourExample.svelte'

  type Args = ComponentProps<typeof Tour.Root>

  const { Story } = defineMeta({
    title: 'Components/Tour',
    component: Tour.Root,
    parameters: {
      docs: {
        description: {
          component: 'A guided tour that helps users understand the interface.',
        },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(_args: Args)}
  <TourExample />
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Start tour' }))

    const welcome = await body.findByRole('dialog', { name: 'Welcome' })
    await waitFor(() => expect(welcome).toBeVisible())

    await userEvent.click(body.getByRole('button', { name: 'Next' }))
    await expect(
      await body.findByRole('dialog', { name: 'Search' }),
    ).toBeInTheDocument()

    // The tooltip step sits above the backdrop: its actions are clickable.
    await userEvent.click(body.getByRole('button', { name: 'Finish' }))
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
  }}
/>
