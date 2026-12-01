<script
  lang="ts"
  module
>
  import * as Tour from '@first-commit/components/tour'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'
  import TourExample from '../../helpers/TourExample.svelte'

  type Args = ComponentProps<typeof Tour.Root>

  const { Story } = defineMeta({
    title: 'Components/Tour',
    component: Tour.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Guided product tour highlighting elements step by step. Full documentation can be found at https://ark-ui.com/docs/components/tour',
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

    await expect(
      await body.findByRole('dialog', { name: 'Welcome' }),
    ).toBeVisible()
  }}
/>
