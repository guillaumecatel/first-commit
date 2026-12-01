<script
  lang="ts"
  module
>
  import * as Accordion from '@first-commit/components/accordion'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Accordion.Root>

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
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet template(args: Args)}
  {let value = $state<string[]>([])}
  {let items = [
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
  ]}
  {const selectedItemIds = $derived(
    items.map((item) => item.value).filter((v) => value.includes(v)),
  )}

  <Accordion.Root
    bind:value
    {...args}
  >
    {#each items as item}
      <Accordion.Item value={item.value}>
        <Accordion.ItemTrigger>
          <span>{item.title}</span>
          <Accordion.ItemIndicator
            >{selectedItemIds.includes(item.value)
              ? 'Close'
              : 'Open'}</Accordion.ItemIndicator
          >
        </Accordion.ItemTrigger>
        <Accordion.ItemContent>
          {item.content}
        </Accordion.ItemContent>
      </Accordion.Item>
    {/each}
  </Accordion.Root>
{/snippet}

<Story name="Default" />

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
  name="Collapsible Horizontal"
  args={{ collapsible: true, orientation: 'horizontal' }}
/>

<Story
  name="Multiple Collapsible"
  args={{ multiple: true, collapsible: true }}
/>

<Story
  name="Multiple Horizontal"
  args={{ multiple: true, orientation: 'horizontal' }}
/>

<Story
  name="Multiple Collapsible Horizontal"
  args={{ multiple: true, collapsible: true, orientation: 'horizontal' }}
/>
