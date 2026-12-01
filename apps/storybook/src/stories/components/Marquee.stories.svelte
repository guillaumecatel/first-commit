<script
  lang="ts"
  module
>
  import * as Button from '@first-commit/components/button'
  import * as Marquee from '@first-commit/components/marquee'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Marquee.Root>

  const brands = [
    'Svelte',
    'Ark UI',
    'Storybook',
    'Tailwind CSS',
    'Bun',
    'Vite',
  ]

  const { Story } = defineMeta({
    title: 'Components/Marquee',
    component: Marquee.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible scrolling marquee that can be paused. Full documentation can be found at https://ark-ui.com/docs/components/marquee',
        },
      },
    },
    args: {
      speed: 50,
      onPauseChange: fn(),
      onLoopComplete: fn(),
    },
    argTypes: {
      side: {
        control: { type: 'radio' },
        options: ['start', 'end', 'top', 'bottom'],
      },
      reverse: {
        control: { type: 'boolean' },
      },
      pauseOnInteraction: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Marquee.Root {...args}>
    <Marquee.Edge side="start" />
    <Marquee.Viewport>
      <Marquee.Content>
        {#each brands as brand (brand)}
          <Marquee.Item>{brand}</Marquee.Item>
        {/each}
      </Marquee.Content>
    </Marquee.Viewport>
    <Marquee.Edge side="end" />
  </Marquee.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('region')).toHaveAttribute(
      'aria-roledescription',
      'marquee',
    )
  }}
/>

<Story
  name="Reverse"
  args={{ reverse: true }}
/>

<Story
  name="Vertical"
  args={{ side: 'bottom' }}
/>

<Story
  name="Pause on interaction"
  args={{ pauseOnInteraction: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Pause' }))

    await expect(canvas.getByTestId('paused')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let paused = $state(false)}

    <Button.Root
      type="button"
      onclick={() => (paused = !paused)}
    >
      {paused ? 'Play' : 'Pause'}
    </Button.Root>
    <Marquee.Root
      {...args}
      bind:paused
    >
      <Marquee.Viewport>
        <Marquee.Content>
          {#each brands as brand (brand)}
            <Marquee.Item>{brand}</Marquee.Item>
          {/each}
        </Marquee.Content>
      </Marquee.Viewport>
    </Marquee.Root>
    <output data-testid="paused">{String(paused)}</output>
  {/snippet}
</Story>
