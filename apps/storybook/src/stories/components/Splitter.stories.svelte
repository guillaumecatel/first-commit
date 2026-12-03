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
            'A component that divides your interface into resizable sections.',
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
{#snippet panelContent(title: string, text: string)}
  <div class="flex flex-col gap-3xs p-md">
    <span class="text-label-md text-fg">{title}</span>
    <span class="text-body-sm text-fg-muted">{text}</span>
  </div>
{/snippet}

{#snippet template(args: Args)}
  <!-- The splitter fills its container: give the container a size. -->
  <div
    class="h-[20rem] w-full max-w-layout-md overflow-hidden rounded-lg border border-border"
  >
    <Splitter.Root {...args}>
      <Splitter.Panel
        id="a"
        class="bg-surface-sunken"
      >
        {@render panelContent(
          'Navigation',
          'Drag the handle or use the arrow keys.',
        )}
      </Splitter.Panel>
      <Splitter.ResizeTrigger
        id="a:b"
        aria-label="Resize panels"
      >
        <Splitter.ResizeTriggerIndicator />
      </Splitter.ResizeTrigger>
      <Splitter.Panel
        id="b"
        class="bg-surface"
      >
        {@render panelContent(
          'Content',
          'This panel takes the remaining space.',
        )}
      </Splitter.Panel>
    </Splitter.Root>
  </div>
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
  play={async ({ canvas }) => {
    // Both panels are laid out with a height in vertical mode.
    await expect(canvas.getByText('Navigation')).toBeVisible()
    await expect(canvas.getByText('Content')).toBeVisible()
  }}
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
