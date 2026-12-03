<script
  lang="ts"
  module
>
  import * as NavigationMenu from '@first-commit/components/navigation-menu'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof NavigationMenu.Root>

  const { Story } = defineMeta({
    title: 'Components/NavigationMenu',
    component: NavigationMenu.Root,
    parameters: {
      docs: {
        description: {
          component: 'A collection of links and menus for website navigation.',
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
{#snippet chevron()}
  <NavigationMenu.ItemIndicator aria-hidden="true">
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  </NavigationMenu.ItemIndicator>
{/snippet}

{#snippet richLink(href: string, title: string, description: string)}
  <NavigationMenu.Link
    {href}
    class="py-xs"
  >
    <span class="flex flex-col gap-3xs">
      <span class="text-label-md text-fg">{title}</span>
      <span class="text-body-sm text-fg-muted">{description}</span>
    </span>
  </NavigationMenu.Link>
{/snippet}

{#snippet template(args: Args)}
  <NavigationMenu.Root {...args}>
    <NavigationMenu.List>
      <NavigationMenu.Item value="products">
        <NavigationMenu.Trigger>
          Products
          {@render chevron()}
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          {@render richLink(
            '#analytics',
            'Analytics',
            'Dashboards and reports',
          )}
          {@render richLink(
            '#automation',
            'Automation',
            'Workflows that run themselves',
          )}
          {@render richLink(
            '#integrations',
            'Integrations',
            'Connect the tools you use',
          )}
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item value="resources">
        <NavigationMenu.Trigger>
          Resources
          {@render chevron()}
        </NavigationMenu.Trigger>
        <NavigationMenu.Content>
          {@render richLink('#guides', 'Guides', 'Step-by-step tutorials')}
          {@render richLink(
            '#changelog',
            'Changelog',
            'What shipped this month',
          )}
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
    await waitFor(() =>
      expect(canvas.getByRole('link', { name: /^Analytics/ })).toBeVisible(),
    )
    await expect(args.onValueChange).toHaveBeenCalledWith({ value: 'products' })
  }}
/>

<Story name="With viewport">
  {#snippet template(args)}
    <NavigationMenu.Root {...args}>
      <NavigationMenu.List>
        <NavigationMenu.Item value="products">
          <NavigationMenu.Trigger>
            Products
            {@render chevron()}
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            {@render richLink(
              '#analytics',
              'Analytics',
              'Dashboards and reports',
            )}
            {@render richLink(
              '#automation',
              'Automation',
              'Workflows that run themselves',
            )}
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Item value="company">
          <NavigationMenu.Trigger>
            Company
            {@render chevron()}
          </NavigationMenu.Trigger>
          <NavigationMenu.Content>
            {@render richLink('#about', 'About', 'Our story and team')}
            {@render richLink('#careers', 'Careers', 'Open positions')}
            {@render richLink('#press', 'Press', 'News and media kit')}
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        <NavigationMenu.Indicator />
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
