<script
  lang="ts"
  module
>
  import * as FloatingPanel from '@first-commit/components/floating-panel'
  import * as Portal from '@first-commit/components/portal'
  import Maximize2Icon from '@lucide/svelte/icons/maximize-2'
  import MinusIcon from '@lucide/svelte/icons/minus'
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw'
  import XIcon from '@lucide/svelte/icons/x'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof FloatingPanel.Root>

  const { Story } = defineMeta({
    title: 'Components/FloatingPanel',
    component: FloatingPanel.Root,
    parameters: {
      docs: {
        description: {
          component: 'Used to display content in a non-modal floating window.',
        },
      },
    },
    args: {
      onOpenChange: fn(),
      onPositionChange: fn(),
      onSizeChange: fn(),
      onStageChange: fn(),
    },
    argTypes: {
      resizable: {
        control: { type: 'boolean' },
      },
      draggable: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <FloatingPanel.Root {...args}>
    <FloatingPanel.Trigger>Open panel</FloatingPanel.Trigger>
    <Portal.Root>
      <FloatingPanel.Positioner>
        <FloatingPanel.Content>
          <FloatingPanel.DragTrigger>
            <FloatingPanel.Header>
              <FloatingPanel.Title>Inspector</FloatingPanel.Title>
              <FloatingPanel.Control>
                <FloatingPanel.StageTrigger
                  stage="minimized"
                  aria-label="Minimize"
                >
                  <MinusIcon />
                </FloatingPanel.StageTrigger>
                <FloatingPanel.StageTrigger
                  stage="maximized"
                  aria-label="Maximize"
                >
                  <Maximize2Icon />
                </FloatingPanel.StageTrigger>
                <FloatingPanel.StageTrigger
                  stage="default"
                  aria-label="Restore"
                >
                  <RotateCcwIcon />
                </FloatingPanel.StageTrigger>
                <FloatingPanel.CloseTrigger aria-label="Close"
                  ><XIcon /></FloatingPanel.CloseTrigger
                >
              </FloatingPanel.Control>
            </FloatingPanel.Header>
          </FloatingPanel.DragTrigger>
          <FloatingPanel.Body>Panel content</FloatingPanel.Body>
          {#each [
            'n',
            'e',
            'w',
            's',
            'ne',
            'se',
            'sw',
            'nw',
          ] as const as axis (axis)}
            <FloatingPanel.ResizeTrigger {axis} />
          {/each}
        </FloatingPanel.Content>
      </FloatingPanel.Positioner>
    </Portal.Root>
  </FloatingPanel.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Open panel' }))

    await expect(await body.findByText('Panel content')).toBeVisible()
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })
  }}
/>

<Story
  name="Default size and position"
  args={{
    defaultSize: { width: 320, height: 240 },
    defaultPosition: { x: 200, y: 100 },
  }}
/>

<Story
  name="Not resizable"
  args={{ resizable: false }}
/>
