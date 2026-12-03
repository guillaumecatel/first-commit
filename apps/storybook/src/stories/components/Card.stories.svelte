<script
  lang="ts"
  module
>
  import * as Button from '@first-commit/components/button'
  import * as Card from '@first-commit/components/card'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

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
      <Card.Title>Storage</Card.Title>
      <Card.Description>You have used 80% of your plan.</Card.Description>
    </Card.Header>
    <Card.Body>Upgrade to keep uploading files.</Card.Body>
    <Card.Footer>
      <Button.Root
        variant="ghost"
        tone="neutral"
        >Later</Button.Root
      >
      <Button.Root>Upgrade</Button.Root>
    </Card.Footer>
  </Card.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Storage' })).toBeVisible()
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
