<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import * as Combobox from '@first-commit/svelte/components/combobox'
  import * as Image from '@first-commit/svelte/components/image'
  import * as Input from '@first-commit/svelte/components/input'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Box from '@first-commit/svelte/layout/box'
  import * as Show from '@first-commit/svelte/layout/show'
  import * as Stack from '@first-commit/svelte/layout/stack'
  import * as Portal from '@first-commit/svelte/utilities/portal'
  import SearchIcon from '@lucide/svelte/icons/search'
  import XIcon from '@lucide/svelte/icons/x'

  import { playable } from '#/helpers'
  import { searchCatalog } from '#/lib/catalog/client'
  import type {
    CollectionSummary,
    CollectionTrack,
    MediaType,
    SearchResults,
  } from '#/lib/catalog/types'
  import { play } from '#/lib/stores/player'
  import { m } from '#/messages/messages'
  import { deLocalizeHref, localizeHref } from '#/messages/runtime'

  type ResultType = 'track' | MediaType

  interface Result {
    /** `{type}/{id}`: unique across the groups. */
    value: string
    type: ResultType
    id: string
    title: string
    subtitle: string
    cover: string
    /** A track plays on selection: it has no page. */
    track?: CollectionTrack
  }

  /** Heading of each group of results. */
  const GROUP_LABELS: Record<ResultType, () => string> = {
    track: () => m['examples.music-streaming-app.header.search_tracks'](),
    artist: () => m['examples.music-streaming-app.header.search_artists'](),
    album: () => m['examples.music-streaming-app.header.search_albums'](),
    playlist: () => m['examples.music-streaming-app.header.search_playlists'](),
    // The search finds none: the mixes are on the home page.
    radio: () => m['examples.music-streaming-app.home.mixes'](),
  }

  /** Waits for a pause in the typing before searching. */
  const DEBOUNCE = 250

  const fromTrack = (track: CollectionTrack): Result => ({
    value: `track/${track.id}`,
    type: 'track',
    id: track.id,
    title: track.title,
    subtitle: track.artist,
    cover: track.cover,
    track,
  })

  const fromSummary = (summary: CollectionSummary): Result => ({
    value: `${summary.type}/${summary.id}`,
    type: summary.type,
    id: summary.id,
    title: summary.title,
    // An artist has no description: what it is.
    subtitle:
      summary.type === 'artist'
        ? m['examples.music-streaming-app.pages.artist.title']()
        : summary.description,
    cover: summary.cover,
  })

  const toResults = (results: SearchResults): Result[] => [
    // Tracks without a preview cannot play.
    ...results.tracks.filter((track) => track.src).map(fromTrack),
    ...results.artists.map(fromSummary),
    ...results.albums.map(fromSummary),
    ...results.playlists.map(fromSummary),
    ...results.radios.map(fromSummary),
  ]

  // Runs during initialization: `useListCollection` holds the results.
  const { collection, set } = Combobox.useListCollection<Result>({
    initialItems: [],
    itemToValue: (result) => result.value,
    itemToString: (result) => result.title,
    groupBy: (result) => result.type,
    groupSort: ['track', 'artist', 'album', 'playlist', 'radio'],
  })

  let loading = $state(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  let controller: AbortController | undefined

  /** Searches the catalog for the text, once the typing pauses. */
  const search = (text: string) => {
    clearTimeout(timer)
    controller?.abort()
    const query = text.trim()
    if (!query) {
      set([])
      loading = false
      return
    }
    loading = true
    timer = setTimeout(async () => {
      const current = new AbortController()
      controller = current
      try {
        set(toResults(await searchCatalog(query, current.signal)))
      } catch (error) {
        if (current.signal.aborted) return
        console.error(error)
        set([])
      } finally {
        if (controller === current) loading = false
      }
    }, DEBOUNCE)
  }

  /** A track plays, an artist, an album or a playlist opens its page. */
  const select = (result: Result) => {
    if (result.track) play(playable(result.track))
    else navigate(localizeHref(`/${result.type}/${result.id}`))
  }

  let inputValue = $state('')

  // On the search page, the field shows its query.
  $effect(() => {
    const url = new URL(location.href)
    if (deLocalizeHref(url.pathname) === '/search') {
      inputValue = url.searchParams.get('q') ?? ''
    }
  })
  let highlightedValue = $state<string | null>(null)

  /** Enter without a highlighted result searches for the text. */
  const onkeydown = (event: KeyboardEvent) => {
    const query = inputValue.trim()
    if (event.key !== 'Enter' || highlightedValue || !query) return
    event.preventDefault()
    navigate(localizeHref(`/search?q=${encodeURIComponent(query)}`))
  }

  /** Under the field, as wide as it (one object, not one per render). */
  const positioning = { sameWidth: true } as const
</script>

<Show.Root above="lg">
  <Box.Root as="search">
    <Combobox.Root
      variant="subtle"
      collection={collection()}
      selectionBehavior="clear"
      {positioning}
      bind:inputValue
      bind:highlightedValue
      onInputValueChange={(details) => search(details.inputValue)}
      onValueChange={(details) => {
        const [result] = details.items as Result[]
        if (result) select(result)
      }}
    >
      <Combobox.Control>
        <Input.Addon>
          <SearchIcon />
        </Input.Addon>
        <Combobox.Input
          data-action="search"
          type="search"
          name="q"
          aria-label={m['examples.music-streaming-app.header.search']()}
          placeholder={m[
            'examples.music-streaming-app.header.search_placeholder'
          ]()}
          enterkeyhint="search"
          {onkeydown}
        />
        <Combobox.ClearTrigger>
          <XIcon />
        </Combobox.ClearTrigger>
      </Combobox.Control>
      <Portal.Root>
        <Combobox.Positioner>
          <Combobox.Content>
            <Combobox.Empty>
              {#if loading}
                {m['examples.music-streaming-app.header.search_loading']()}
              {:else}
                {m['examples.music-streaming-app.header.search_empty']({
                  query: inputValue.trim(),
                })}
              {/if}
            </Combobox.Empty>
            {#each collection().group() as [type, results] (type)}
              <Combobox.ItemGroup>
                <Combobox.ItemGroupLabel>
                  {GROUP_LABELS[type as ResultType]()}
                </Combobox.ItemGroupLabel>
                {#each results as result (result.value)}
                  <Combobox.Item item={result}>
                    <Image.Root
                      src={result.cover}
                      alt=""
                      size="sm"
                      shape={result.type === 'artist' ? 'circle' : 'rounded'}
                    />
                    <Stack.Root gap="none">
                      <Combobox.ItemText>{result.title}</Combobox.ItemText>
                      <Text.Root
                        variant="caption"
                        tone="muted"
                      >
                        {result.subtitle}
                      </Text.Root>
                    </Stack.Root>
                  </Combobox.Item>
                {/each}
              </Combobox.ItemGroup>
            {/each}
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal.Root>
    </Combobox.Root>
  </Box.Root>
</Show.Root>
