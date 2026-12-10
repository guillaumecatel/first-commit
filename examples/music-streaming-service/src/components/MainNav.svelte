<script
  lang="ts"
  module
>
  export type Section = 'home' | 'search' | 'library'
</script>

<script lang="ts">
  import * as Nav from '@first-commit/svelte/components/nav'
  import * as Shell from '@first-commit/svelte/layout/shell'
  import HouseIcon from '@lucide/svelte/icons/house'
  import LibraryIcon from '@lucide/svelte/icons/library'
  import SearchIcon from '@lucide/svelte/icons/search'

  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  interface Props {
    /** Section of the page, marked as the current one. */
    current?: Section
    /** A list in the sidebar, or tabs with their icons at the bottom. */
    layout?: 'list' | 'tabs'
  }

  const { current, layout = 'list' }: Props = $props()

  const SECTIONS = [
    {
      id: 'home',
      href: '/',
      icon: HouseIcon,
      label: () => m['examples.music-streaming-app.nav.home'](),
    },
    {
      id: 'search',
      href: '/search',
      icon: SearchIcon,
      label: () => m['examples.music-streaming-app.nav.search'](),
    },
    {
      id: 'library',
      href: '/library',
      icon: LibraryIcon,
      label: () => m['examples.music-streaming-app.nav.library'](),
    },
  ] as const

  const navLayout = $derived(layout === 'tabs' ? 'tabs' : 'vertical')
</script>

<!-- Server-rendered links: no island needed. -->
<Nav.Root label={m['examples.music-streaming-app.nav.label']()}>
  <Nav.List layout={navLayout}>
    {#each SECTIONS as section (section.id)}
      <Nav.Item>
        <Nav.Link
          href={localizeHref(section.href)}
          layout={navLayout}
          current={current === section.id}
        >
          <section.icon aria-hidden="true" />
          {#if layout === 'list'}
            <!-- Hidden, still read, in a sidebar narrowed to icons. -->
            <Shell.Label>{section.label()}</Shell.Label>
          {:else}
            {section.label()}
          {/if}
        </Nav.Link>
      </Nav.Item>
    {/each}
  </Nav.List>
</Nav.Root>
