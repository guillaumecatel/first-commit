<script
  lang="ts"
  module
>
  import * as AppShell from '@first-commit/components/app-shell'
  import * as Box from '@first-commit/components/box'
  import * as Heading from '@first-commit/components/heading'
  import * as Nav from '@first-commit/components/nav'
  import * as Show from '@first-commit/components/show'
  import * as Stack from '@first-commit/components/stack'
  import * as Text from '@first-commit/components/text'
  import HouseIcon from '@lucide/svelte/icons/house'
  import LibraryIcon from '@lucide/svelte/icons/library'
  import SearchIcon from '@lucide/svelte/icons/search'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, within } from 'storybook/test'
  import type { Component } from 'svelte'

  import { m } from '../../translations/messages.js'

  const LINKS: { id: string; label: () => string; icon: Component }[] = [
    { id: 'home', label: m.nav_home, icon: HouseIcon },
    { id: 'search', label: m.nav_search, icon: SearchIcon },
    { id: 'library', label: m.nav_library, icon: LibraryIcon },
  ]

  const { Story } = defineMeta({
    title: 'Components/AppShell',
    component: AppShell.Root,
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Frame of an application, the height of the viewport: `Header`, then a `Body` with a `Sidebar` (from `lg` up) and a `Main` area that scroll on their own, then a `Footer` that stays in view (a player, a tab bar). Wrap the parts that only belong to small screens, a header or a tab bar, in `Show below="lg"`. The `app-shell.sidebar-width` token sets the width of the sidebar. The parts need no context, so they also work in an Astro page. With `resizable`, the sidebar gets a handle to resize it with the pointer or the keyboard (arrows, Home collapses, End widens, Enter toggles); below `minSize` it narrows to icons, where `Label` hides its text (still read by assistive technologies) and `Expanded` hides its content. Bind `size` (in rem) to keep the width.',
        },
        story: { inline: false, iframeHeight: 480 },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet navigation(layout: 'vertical' | 'tabs', labelled = false)}
  <Nav.Root label={m.nav_label()}>
    <Nav.List {layout}>
      {#each LINKS as link, index (link.id)}
        <Nav.Item>
          <Nav.Link
            href="#{link.id}"
            {layout}
            current={index === 0}
          >
            <link.icon />
            {#if labelled}
              <AppShell.Label>{link.label()}</AppShell.Label>
            {:else}
              {link.label()}
            {/if}
          </Nav.Link>
        </Nav.Item>
      {/each}
    </Nav.List>
  </Nav.Root>
{/snippet}

{#snippet template()}
  {@render shell(false)}
{/snippet}

{#snippet shell(resizable: boolean)}
  <AppShell.Root>
    <Show.Root below="lg">
      <AppShell.Header>
        <Box.Root
          paddingX="lg"
          paddingY="sm"
        >
          <Text.Root variant="label-lg">{m.app_shell_brand()}</Text.Root>
        </Box.Root>
      </AppShell.Header>
    </Show.Root>
    <AppShell.Body>
      <AppShell.Sidebar
        aria-label={m.app_shell_sidebar()}
        {resizable}
        resizeLabel={m.app_shell_resize()}
      >
        <Box.Root padding="lg">
          <Stack.Root gap="xl">
            {#if resizable}
              <AppShell.Expanded>
                <Text.Root variant="label-lg">{m.app_shell_brand()}</Text.Root>
              </AppShell.Expanded>
            {:else}
              <Text.Root variant="label-lg">{m.app_shell_brand()}</Text.Root>
            {/if}
            {@render navigation('vertical', resizable)}
          </Stack.Root>
        </Box.Root>
      </AppShell.Sidebar>
      <AppShell.Main>
        <Box.Root padding="2xl">
          <Stack.Root gap="md">
            <Heading.Root
              level={1}
              size="xl"
              >{m.app_shell_title()}</Heading.Root
            >
            <Text.Root tone="muted">{m.app_shell_body()}</Text.Root>
          </Stack.Root>
        </Box.Root>
      </AppShell.Main>
    </AppShell.Body>
    <AppShell.Footer>
      <Box.Root
        surface="default"
        border="top"
        paddingX="lg"
        paddingY="md"
      >
        <Text.Root
          variant="body-sm"
          tone="muted"
          >{m.app_shell_footer()}</Text.Root
        >
      </Box.Root>
      <Show.Root below="lg">
        <Box.Root
          surface="default"
          border="top"
        >
          {@render navigation('tabs')}
        </Box.Root>
      </Show.Root>
    </AppShell.Footer>
  </AppShell.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    // The test viewport is 1024px wide: the sidebar shows, the tab bar not.
    await expect(
      canvas.getByRole('complementary', { name: m.app_shell_sidebar() }),
    ).toBeVisible()
    await expect(canvas.getByRole('main')).toBeVisible()
    await expect(canvas.getAllByRole('navigation')).toHaveLength(1)
    await expect(
      canvas.getByRole('heading', { level: 1, name: m.app_shell_title() }),
    ).toBeVisible()
  }}
/>

<Story
  name="Resizable"
  play={async ({ canvas, userEvent }) => {
    const sidebar = canvas.getByRole('complementary', {
      name: m.app_shell_sidebar(),
    })
    const handle = canvas.getByRole('separator', {
      name: m.app_shell_resize(),
    })
    const inSidebar = within(sidebar)
    const expanded = sidebar.getBoundingClientRect().width

    // Home narrows the sidebar to icons: the links keep their name.
    handle.focus()
    await userEvent.keyboard('{Home}')
    await expect(sidebar.getBoundingClientRect().width).toBeLessThan(expanded)
    await expect(inSidebar.getByText(m.app_shell_brand())).not.toBeVisible()
    await expect(
      inSidebar.getByRole('link', { name: m.nav_home() }),
    ).toBeInTheDocument()

    // Enter restores the width, an arrow then widens it.
    await userEvent.keyboard('{Enter}')
    await expect(sidebar.getBoundingClientRect().width).toBe(expanded)
    await expect(inSidebar.getByText(m.app_shell_brand())).toBeVisible()
    const value = Number(handle.getAttribute('aria-valuenow'))
    await userEvent.keyboard('{ArrowRight}')
    await expect(Number(handle.getAttribute('aria-valuenow'))).toBeGreaterThan(
      value,
    )

    // The review state: narrowed to icons.
    await userEvent.keyboard('{Home}')
  }}
>
  {#snippet template()}
    {@render shell(true)}
  {/snippet}
</Story>

<!-- The test runner has a fixed 1024px viewport: this story is for review in Storybook. -->
<Story
  name="Mobile"
  globals={{ viewport: { value: 'mobile1', isRotated: false } }}
  tags={['!visual']}
/>
