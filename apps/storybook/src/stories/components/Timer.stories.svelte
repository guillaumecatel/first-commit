<script
  lang="ts"
  module
>
  import * as Timer from '@first-commit/components/timer'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import RotateCcwIcon from '@lucide/svelte/icons/rotate-ccw'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Timer.Root>

  const { Story } = defineMeta({
    title: 'Components/Timer',
    component: Timer.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Used to record the time elapsed from zero or since a specified target time.',
        },
      },
    },
    args: {
      onTick: fn(),
      onComplete: fn(),
    },
    argTypes: {
      countdown: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Timer.Root {...args}>
    <Timer.Area>
      <Timer.Item type="minutes" />
      <Timer.Separator>:</Timer.Separator>
      <Timer.Item type="seconds" />
    </Timer.Area>
    <Timer.Control>
      <Timer.ActionTrigger action="start"
        ><PlayIcon />Start</Timer.ActionTrigger
      >
      <Timer.ActionTrigger action="pause"
        ><PauseIcon />Pause</Timer.ActionTrigger
      >
      <Timer.ActionTrigger action="resume"
        ><PlayIcon />Resume</Timer.ActionTrigger
      >
      <Timer.ActionTrigger action="reset"
        ><RotateCcwIcon />Reset</Timer.ActionTrigger
      >
    </Timer.Control>
  </Timer.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Start' }))

    await expect(canvas.getByRole('button', { name: 'Pause' })).toBeVisible()
  }}
/>

<Story
  name="Countdown"
  args={{ countdown: true, startMs: 5 * 60 * 1000 }}
/>

<Story
  name="Auto start"
  args={{ autoStart: true }}
/>
