<script lang="ts">
  import * as AppShell from '@first-commit/components/app-shell'
  import * as Box from '@first-commit/components/box'
  import * as Heading from '@first-commit/components/heading'
  import * as Inline from '@first-commit/components/inline'
  import * as Nav from '@first-commit/components/nav'
  import * as Stack from '@first-commit/components/stack'
  import * as Text from '@first-commit/components/text'

  import NavIcon from '../components/NavIcon.svelte'
  import { APP, NAVIGATION, type Section } from '../data/catalog'
  import { ui } from '../lib/app'
  import LibraryList from './LibraryList.svelte'
  import ThemeToggle from './ThemeToggle.svelte'

  /**
   * Sidebar of the app: navigation, theme and library. It resizes with its
   * handle and narrows to icons; kept from page to page
   * (`transition:persist`), it receives the props of each new page.
   */
  interface Props {
    section?: Section
    collection?: string
  }

  let { section, collection }: Props = $props()

  $effect(() => ui.restoreSidebar())
</script>

<AppShell.Sidebar
  aria-label="Sidebar"
  resizable
  resizeLabel="Resize the sidebar"
  bind:size={() => ui.sidebarSize, (size) => ui.resizeSidebar(size)}
>
  <Box.Root padding="lg">
    <Stack.Root gap="xl">
      <Inline.Root
        justify="between"
        wrap={false}
      >
        <AppShell.Expanded>
          <Text.Root variant="label-lg">{APP.name}</Text.Root>
        </AppShell.Expanded>
        <ThemeToggle />
      </Inline.Root>
      <Nav.Root label="Main">
        <Nav.List>
          {#each NAVIGATION as item (item.id)}
            <Nav.Item>
              <Nav.Link
                href={item.href}
                current={section === item.id}
              >
                <NavIcon section={item.id} />
                <AppShell.Label>{item.label}</AppShell.Label>
              </Nav.Link>
            </Nav.Item>
          {/each}
        </Nav.List>
      </Nav.Root>
      <Stack.Root
        as="section"
        gap="sm"
        aria-labelledby="sidebar-library"
      >
        <AppShell.Label as="div">
          <Heading.Root
            id="sidebar-library"
            level={2}
            size="xs"
            >Your library</Heading.Root
          >
        </AppShell.Label>
        <LibraryList current={collection} />
      </Stack.Root>
    </Stack.Root>
  </Box.Root>
</AppShell.Sidebar>
