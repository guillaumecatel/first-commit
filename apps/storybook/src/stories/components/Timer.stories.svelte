<script
  lang="ts"
  module
>
  import * as Timer from '@first-commit/components/timer'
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
            'Countdown or stopwatch timer with start, pause and reset actions. Full documentation can be found at https://ark-ui.com/docs/components/timer',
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
      <Timer.ActionTrigger action="start">Start</Timer.ActionTrigger>
      <Timer.ActionTrigger action="pause">Pause</Timer.ActionTrigger>
      <Timer.ActionTrigger action="resume">Resume</Timer.ActionTrigger>
      <Timer.ActionTrigger action="reset">Reset</Timer.ActionTrigger>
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
