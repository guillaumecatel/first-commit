<script
  lang="ts"
  module
>
  import * as ToggleGroup from '@first-commit/components/toggle-group'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof ToggleGroup.Root>

  const { Story } = defineMeta({
    title: 'Components/ToggleGroup',
    component: ToggleGroup.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible group of toggle buttons with single or multiple selection. Full documentation can be found at https://ark-ui.com/docs/components/toggle-group',
        },
      },
    },
    args: {
      onValueChange: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['horizontal', 'vertical'],
      },
      multiple: {
        control: { type: 'boolean' },
      },
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <ToggleGroup.Root
    aria-label="Text alignment"
    {...args}
  >
    <ToggleGroup.Item value="left">Left</ToggleGroup.Item>
    <ToggleGroup.Item value="center">Center</ToggleGroup.Item>
    <ToggleGroup.Item value="right">Right</ToggleGroup.Item>
  </ToggleGroup.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    // In single selection mode, items are exposed as radios.
    const center = canvas.getByRole('radio', { name: 'Center' })

    await userEvent.click(center)

    await expect(center).toHaveAttribute('aria-checked', 'true')
    await expect(args.onValueChange).toHaveBeenCalledWith({ value: ['center'] })
  }}
/>

<Story
  name="Multiple"
  args={{ multiple: true }}
/>

<Story
  name="Vertical"
  args={{ orientation: 'vertical' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Controlled"
  args={{ multiple: true }}
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Right' }))

    await expect(canvas.getByTestId('value')).toHaveTextContent('left, right')
  }}
>
  {#snippet template(args)}
    {let value = $state(['left'])}

    <ToggleGroup.Root
      aria-label="Text alignment"
      {...args}
      bind:value
    >
      <ToggleGroup.Item value="left">Left</ToggleGroup.Item>
      <ToggleGroup.Item value="center">Center</ToggleGroup.Item>
      <ToggleGroup.Item value="right">Right</ToggleGroup.Item>
    </ToggleGroup.Root>
    <output data-testid="value">{value.join(', ')}</output>
  {/snippet}
</Story>
