<script lang="ts">
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Nav from '@first-commit/svelte/components/nav'
  import * as Box from '@first-commit/svelte/layout/box'
  import * as Inline from '@first-commit/svelte/layout/inline'
  import * as Shell from '@first-commit/svelte/layout/shell'
  import * as Stack from '@first-commit/svelte/layout/stack'

  import Logo from '../components/Logo.svelte'
  import NavIcon from '../components/NavIcon.svelte'
  import { NAVIGATION, type Section } from '../data/catalog'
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

<Shell.Sidebar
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
        <Logo collapsible />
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
                <Shell.Label>{item.label}</Shell.Label>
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
        <Shell.Label as="div">
          <Heading.Root
            id="sidebar-library"
            level={2}
            size="xs"
            >Your library</Heading.Root
          >
        </Shell.Label>
        <LibraryList current={collection} />
      </Stack.Root>
    </Stack.Root>
  </Box.Root>
</Shell.Sidebar>
