<script lang="ts">
  import HouseIcon from '@lucide/svelte/icons/house'
  import LibraryIcon from '@lucide/svelte/icons/library'
  import SearchIcon from '@lucide/svelte/icons/search'

  /** Icon of a section of the navigation. */
  interface Props {
    section: 'home' | 'search' | 'library'
  }

  let { section }: Props = $props()

  const ICONS = { home: HouseIcon, search: SearchIcon, library: LibraryIcon }
  const Icon = $derived(ICONS[section])
</script>

<Icon />
