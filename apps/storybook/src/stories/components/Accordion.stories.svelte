<script
  lang="ts"
  module
>
  import * as Accordion from '@first-commit/components/accordion'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Accordion.Root>

  const items = [
    {
      value: 'ark-ui',
      title: 'What is Ark UI?',
      content: 'A headless component library for building accessible web apps.',
    },
    {
      value: 'getting-started',
      title: 'How to get started?',
      content: 'Install the package and import the components you need.',
    },
    {
      value: 'maintainers',
      title: 'Who maintains this project?',
      content: 'Ark UI is maintained by the Chakra UI team.',
    },
  ]

  const { Story } = defineMeta({
    title: 'Components/Accordion',
    component: Accordion.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible accordion component for displaying collapsible content sections. Full documentation can be found at https://ark-ui.com/docs/components/accordion',
        },
      },
    },
    args: {
      onFocusChange: fn(),
      onValueChange: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['vertical', 'horizontal'],
      },
      collapsible: {
        control: { type: 'boolean' },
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

{#snippet itemsList()}
  {#each items as item (item.value)}
    <Accordion.Item value={item.value}>
      <Accordion.ItemTrigger>
        <span>{item.title}</span>
        <Accordion.ItemContext>
          {#snippet render(itemState)}
            <Accordion.ItemIndicator>
              {itemState().expanded ? '−' : '+'}
            </Accordion.ItemIndicator>
          {/snippet}
        </Accordion.ItemContext>
      </Accordion.ItemTrigger>
      <Accordion.ItemContent>{item.content}</Accordion.ItemContent>
    </Accordion.Item>
  {/each}
{/snippet}

{#snippet template(args: Args)}
  <Accordion.Root {...args}>{@render itemsList()}</Accordion.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    // The indicator is hidden from assistive technologies, so the trigger
    // name is the title alone.
    const trigger = canvas.getByRole('button', { name: 'What is Ark UI?' })

    await userEvent.click(trigger)

    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onValueChange).toHaveBeenCalledWith({ value: ['ark-ui'] })
    // The indicator must be phrasing content inside the trigger <button>.
    await expect(
      trigger.querySelector('[data-part="item-indicator"]')?.tagName,
    ).toBe('SPAN')
  }}
/>

<Story
  name="Default value"
  args={{ defaultValue: ['getting-started'] }}
/>

<Story
  name="Collapsible"
  args={{ collapsible: true }}
/>

<Story
  name="Multiple"
  args={{ multiple: true }}
/>

<Story
  name="Horizontal"
  args={{ orientation: 'horizontal' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Controlled"
  args={{ multiple: true }}
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'How to get started?' }),
    )

    await expect(canvas.getByTestId('value')).toHaveTextContent(
      'ark-ui, getting-started',
    )
  }}
>
  {#snippet template(args)}
    {let value = $state(['ark-ui'])}

    <Accordion.Root
      {...args}
      bind:value
    >
      {@render itemsList()}
    </Accordion.Root>
    <output data-testid="value">{value.join(', ')}</output>
  {/snippet}
</Story>
