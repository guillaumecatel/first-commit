<script lang="ts">
  import * as Heading from '@first-commit/components/heading'
  import * as Input from '@first-commit/components/input'
  import * as Show from '@first-commit/components/show'
  import * as Stack from '@first-commit/components/stack'
  import * as Text from '@first-commit/components/text'
  import * as VisuallyHidden from '@first-commit/components/visually-hidden'

  import { search } from '../data/catalog'
  import CollectionCarousel from './CollectionCarousel.svelte'
  import CollectionGrid from './CollectionGrid.svelte'
  import TrackList from './TrackList.svelte'

  /**
   * Searches the catalog as you type. The query lives in the URL (`?q=`), so
   * a search can be shared, and back returns to it. The page passes it, so
   * the server renders the results.
   */
  interface Props {
    query?: string
  }

  let { query = $bindable('') }: Props = $props()
  let input = $state<HTMLInputElement | null>(null)

  const results = $derived(search(query))
  const count = $derived(
    results ? results.collections.length + results.tracks.length : 0,
  )

  $effect(() => {
    input?.focus()
  })

  $effect(() => {
    const url = new URL(location.href)
    if (query.trim()) url.searchParams.set('q', query.trim())
    else url.searchParams.delete('q')
    history.replaceState(history.state, '', url)
  })
</script>

<Stack.Root gap="xl">
  <Stack.Root
    as="search"
    gap="none"
  >
    <Input.Root
      bind:ref={input}
      bind:value={query}
      type="search"
      size="lg"
      aria-label="Search"
      placeholder="Artists, albums, tracks"
    />
  </Stack.Root>

  {#if !results}
    <Text.Root tone="muted"
      >Search the catalogue by artist, album or track.</Text.Root
    >
  {:else if count === 0}
    <Text.Root
      tone="muted"
      role="status"
      >Nothing found for “{query.trim()}”.</Text.Root
    >
  {:else}
    <VisuallyHidden.Root role="status">{count} results</VisuallyHidden.Root>
    {#if results.collections.length > 0}
      {@const ids = results.collections.map((collection) => collection.id)}
      <Stack.Root
        as="section"
        aria-labelledby="search-collections"
      >
        <!-- A grid from md up, a carousel below. -->
        <Show.Root above="md">
          <Stack.Root gap="md">
            <Heading.Root
              id="search-collections"
              size="md"
              >Albums and playlists</Heading.Root
            >
            <CollectionGrid
              {ids}
              eager
            />
          </Stack.Root>
        </Show.Root>
        <Show.Root below="md">
          {#key ids.join()}
            <CollectionCarousel
              title="Albums and playlists"
              headingId="search-collections-row"
              {ids}
              eager
            />
          {/key}
        </Show.Root>
      </Stack.Root>
    {/if}
    {#if results.tracks.length > 0}
      <Stack.Root
        as="section"
        gap="md"
        aria-labelledby="search-tracks"
      >
        <Heading.Root
          id="search-tracks"
          size="md"
          >Tracks</Heading.Root
        >
        <TrackList
          trackIds={results.tracks.map((track) => track.id)}
          label="Tracks"
        />
      </Stack.Root>
    {/if}
  {/if}
</Stack.Root>
