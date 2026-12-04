<script
  lang="ts"
  module
>
  import * as Button from '@first-commit/components/button'
  import * as Card from '@first-commit/components/card'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Card.Root>

  const { Story } = defineMeta({
    title: 'Components/Card',
    component: Card.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Contained surface. Its padding follows the density (`inset.*` tokens).',
        },
      },
    },
    args: { variant: 'outline', size: 'md' },
    argTypes: {
      variant: {
        control: 'inline-radio',
        options: ['outline', 'elevated', 'filled'],
      },
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Card.Root
    {...args}
    class="max-w-layout-sm"
  >
    <Card.Header>
      <Card.Title>{m.card_storage_title()}</Card.Title>
      <Card.Description>{m.card_storage_description()}</Card.Description>
    </Card.Header>
    <Card.Body>{m.card_storage_body()}</Card.Body>
    <Card.Footer>
      <Button.Root
        variant="ghost"
        tone="neutral"
        >{m.common_later()}</Button.Root
      >
      <Button.Root>{m.card_upgrade()}</Button.Root>
    </Card.Footer>
  </Card.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('heading', { name: m.card_storage_title() }),
    ).toBeVisible()
  }}
/>

<Story
  name="Elevated"
  args={{ variant: 'elevated' }}
/>

<Story
  name="Filled"
  args={{ variant: 'filled' }}
/>
