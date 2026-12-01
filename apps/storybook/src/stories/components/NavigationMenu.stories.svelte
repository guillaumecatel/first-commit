<script
  lang="ts"
  module
>
  import * as NavigationMenu from '@first-commit/components/navigation-menu'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof NavigationMenu.Root>

  const { Story } = defineMeta({
    title: 'Components/NavigationMenu',
    component: NavigationMenu.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible site navigation with expandable sections. Full documentation can be found at https://ark-ui.com/docs/components/navigation-menu',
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
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <NavigationMenu.Root {...args}>
    <NavigationMenu.List>
      <NavigationMenu.Item value="products">
        <NavigationMenu.Trigger>
          Products
          <NavigationMenu.ItemIndicator aria-hidden="true"
            >&#9662;</NavigationMenu.ItemIndicator
          >
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <NavigationMenu.Link href="#analytics">Analytics</NavigationMenu.Link>
          <NavigationMenu.Link href="#automation"
            >Automation</NavigationMenu.Link
          >
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item value="docs">
        <NavigationMenu.Link href="#docs">Docs</NavigationMenu.Link>
      </NavigationMenu.Item>
      <NavigationMenu.Indicator />
    </NavigationMenu.List>
  </NavigationMenu.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Products' })

    await userEvent.click(trigger)

    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByRole('link', { name: 'Analytics' })).toBeVisible()
    await expect(args.onValueChange).toHaveBeenCalledWith({ value: 'products' })
  }}
/>

<Story name="With viewport">
  {#snippet template(args)}
    <NavigationMenu.Root {...args}>
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#analytics"
              >Analytics</NavigationMenu.Link
            >
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="company">
          <NavigationMenu.Trigger>Company</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <NavigationMenu.Link href="#about">About</NavigationMenu.Link>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
      <NavigationMenu.ViewportPositioner>
        <NavigationMenu.Viewport />
      </NavigationMenu.ViewportPositioner>
    </NavigationMenu.Root>
  {/snippet}
</Story>

<Story
  name="Vertical"
  args={{ orientation: 'vertical' }}
/>
