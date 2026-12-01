<script
  lang="ts"
  module
>
  import * as Splitter from '@first-commit/components/splitter'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Splitter.Root>

  const { Story } = defineMeta({
    title: 'Components/Splitter',
    component: Splitter.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible resizable panels separated by draggable handles. Full documentation can be found at https://ark-ui.com/docs/components/splitter',
        },
      },
    },
    args: {
      panels: [{ id: 'a' }, { id: 'b' }],
      defaultSize: [30, 70],
      onResize: fn(),
      onResizeEnd: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['horizontal', 'vertical'],
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Splitter.Root {...args}>
    <Splitter.Panel id="a">Navigation</Splitter.Panel>
    <Splitter.ResizeTrigger
      id="a:b"
      aria-label="Resize panels"
    >
      <Splitter.ResizeTriggerIndicator />
    </Splitter.ResizeTrigger>
    <Splitter.Panel id="b">Content</Splitter.Panel>
  </Splitter.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const separator = canvas.getByRole('separator', { name: 'Resize panels' })

    separator.focus()
    await userEvent.keyboard('{ArrowRight}')

    await expect(args.onResize).toHaveBeenCalled()
  }}
/>

<Story
  name="Vertical"
  args={{ orientation: 'vertical' }}
/>

<Story
  name="Min and max sizes"
  args={{
    panels: [
      { id: 'a', minSize: 20, maxSize: 60 },
      { id: 'b', minSize: 40 },
    ],
  }}
/>

<Story
  name="Collapsible"
  args={{
    panels: [
      { id: 'a', collapsible: true, collapsedSize: 5, minSize: 20 },
      { id: 'b' },
    ],
  }}
/>
