<script
  lang="ts"
  module
>
  import * as Portal from '@first-commit/components/portal'
  import * as Select from '@first-commit/components/select'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Select.Root>

  const collection = Select.createListCollection({
    items: [
      { label: 'React', value: 'react' },
      { label: 'Solid', value: 'solid' },
      { label: 'Svelte', value: 'svelte' },
      { label: 'Vue', value: 'vue', disabled: true },
    ],
  })

  const { Story } = defineMeta({
    title: 'Components/Select',
    component: Select.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible select for picking one or more options from a list. Full documentation can be found at https://ark-ui.com/docs/components/select',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onOpenChange: fn(),
    },
    argTypes: {
      multiple: {
        control: { type: 'boolean' },
      },
      disabled: {
        control: { type: 'boolean' },
      },
      invalid: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet options()}
  <Portal.Root>
    <Select.Positioner>
      <Select.Content>
        <Select.ItemGroup>
          <Select.ItemGroupLabel>Frameworks</Select.ItemGroupLabel>
          {#each collection.items as item (item.value)}
            <Select.Item {item}>
              <Select.ItemText>{item.label}</Select.ItemText>
              <Select.ItemIndicator aria-hidden="true">✓</Select.ItemIndicator>
            </Select.Item>
          {/each}
        </Select.ItemGroup>
      </Select.Content>
    </Select.Positioner>
  </Portal.Root>
{/snippet}

{#snippet template(args: Args)}
  <Select.Root
    {...args}
    {collection}
  >
    <Select.Label>Framework</Select.Label>
    <Select.Control>
      <Select.Trigger>
        <Select.ValueText placeholder="Select a framework" />
        <Select.Indicator aria-hidden="true">&#9662;</Select.Indicator>
      </Select.Trigger>
      <Select.ClearTrigger>&#10005;</Select.ClearTrigger>
    </Select.Control>
    {@render options()}
    <Select.HiddenSelect />
  </Select.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('combobox', { name: 'Framework' }))
    await userEvent.click(await body.findByRole('option', { name: 'Svelte' }))

    await expect(args.onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: ['svelte'] }),
    )
  }}
/>

<Story
  name="Multiple"
  args={{ multiple: true }}
/>

<Story
  name="Default value"
  args={{ defaultValue: ['solid'] }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Invalid"
  args={{ invalid: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('combobox', { name: 'Framework' }))
    await userEvent.click(await body.findByRole('option', { name: 'React' }))

    await expect(canvas.getByTestId('value')).toHaveTextContent('react')
  }}
>
  {#snippet template(args)}
    {let value = $state<string[]>([])}

    <Select.Root
      {...args}
      {collection}
      bind:value
    >
      <Select.Label>Framework</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Select a framework" />
        </Select.Trigger>
      </Select.Control>
      {@render options()}
    </Select.Root>
    <output data-testid="value">{value.join(', ')}</output>
  {/snippet}
</Story>
