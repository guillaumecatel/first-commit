<script
  lang="ts"
  module
>
  import * as Text from '@guillaumecatel/svelte/components/text'
  import * as Box from '@guillaumecatel/svelte/layout/box'
  import * as Container from '@guillaumecatel/svelte/layout/container'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Container.Root>

  const { Story } = defineMeta({
    title: 'Layout/Container',
    component: Container.Root,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Page container: centres the content, caps its width (`prose` or a `breakpoint.*` token) and adds the page gutters, which grow with the screen.',
        },
      },
    },
    args: { width: 'prose', gutter: true },
    argTypes: {
      width: {
        control: 'inline-radio',
        options: ['none', 'prose', 'lg', 'xl', '2xl'],
      },
      gutter: { control: 'boolean' },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Container.Root
    {...args}
    data-testid="container"
  >
    <Box.Root
      surface="sunken"
      padding="lg"
    >
      <Text.Root>{m.container_content()}</Text.Root>
    </Box.Root>
  </Container.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    const container = getComputedStyle(canvas.getByTestId('container'))
    // At 1024px, the `md` gutter applies: `space.2xl` (2rem).
    await expect(container.paddingInlineStart).toBe('32px')
    await expect(container.maxWidth).not.toBe('none')
  }}
/>

<Story
  name="Full width"
  args={{ width: 'none' }}
/>
