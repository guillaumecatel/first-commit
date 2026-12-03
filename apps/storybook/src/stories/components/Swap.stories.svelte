<script
  lang="ts"
  module
>
  import * as Button from '@first-commit/components/button'
  import * as Swap from '@first-commit/components/swap'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Swap.Root>

  // A toggle button per effect: its name stays the same, `aria-pressed` tells the state.
  const DEMOS = {
    fade: {
      label: 'Favorite',
      on: 'M20 6 9 17l-5-5',
      off: 'M18 6 6 18M6 6l12 12',
    },
    scale: {
      label: 'Mute',
      on: 'M11 5 6 9H2v6h4l5 4zM22 9l-6 6M16 9l6 6',
      off: 'M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14',
    },
    rotate: {
      label: 'Dark mode',
      on: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z',
      off: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
    },
    flip: {
      label: 'Pause',
      on: 'M6 4h4v16H6zM14 4h4v16h-4z',
      off: 'M6 4l14 8-14 8z',
    },
  } as const

  const { Story } = defineMeta({
    title: 'Components/Swap',
    component: Swap.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A component for swapping between two visual states with optional animation.',
        },
      },
    },
    argTypes: {
      swap: {
        control: { type: 'boolean' },
      },
      effect: {
        control: { type: 'select' },
        options: ['fade', 'scale', 'rotate', 'flip'],
      },
    },
    args: {
      effect: 'fade',
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  {let pressed = $state(false)}
  {@const demo = DEMOS[args.effect ?? 'fade']}

  <Button.Root
    type="button"
    variant="outline"
    tone="neutral"
    iconOnly
    aria-label={demo.label}
    aria-pressed={args.swap ?? pressed}
    onclick={() => (pressed = !pressed)}
  >
    <Swap.Root
      {...args}
      swap={args.swap ?? pressed}
    >
      {#each ['on', 'off'] as const as type (type)}
        <Swap.Indicator {type}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d={demo[type]} />
          </svg>
        </Swap.Indicator>
      {/each}
    </Swap.Root>
  </Button.Root>
{/snippet}

<Story
  name="Fade"
  play={async ({ canvas, canvasElement, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Favorite' })
    const indicator = (type: string) =>
      canvasElement.querySelector(
        `[data-part="indicator"][data-type="${type}"]`,
      )

    await expect(button).toHaveAttribute('aria-pressed', 'false')
    await expect(indicator('off')).toBeVisible()
    await expect(indicator('on')).not.toBeVisible()

    await userEvent.click(button)

    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(indicator('on')).toHaveAttribute('data-state', 'open')
    // Presence hides the leaving indicator once its exit animation ends.
    await waitFor(() => expect(indicator('off')).not.toBeVisible())
  }}
/>

<Story
  name="Scale"
  args={{ effect: 'scale' }}
/>

<Story
  name="Rotate"
  args={{ effect: 'rotate' }}
/>

<Story
  name="Flip"
  args={{ effect: 'flip' }}
/>

<Story
  name="Swapped"
  args={{ swap: true }}
/>
