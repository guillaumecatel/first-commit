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

  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  type ResultType = 'track' | 'album' | 'playlist'

  interface Result {
    id: string
    type: ResultType
    title: string
    subtitle: string
  }

  // Demo data: there is no catalog behind the app yet.
  const RESULTS: Result[] = [
    {
      id: 'night-drive',
      type: 'playlist',
      title: 'Night Drive',
      subtitle: 'Tonal',
    },
    {
      id: 'focus-flow',
      type: 'playlist',
      title: 'Focus Flow',
      subtitle: 'Tonal',
    },
    {
      id: 'morning-coffee',
      type: 'playlist',
      title: 'Morning Coffee',
      subtitle: 'Tonal',
    },
    {
      id: 'neon-skies',
      type: 'album',
      title: 'Neon Skies',
      subtitle: 'Nova Lights',
    },
    { id: 'tidal', type: 'album', title: 'Tidal', subtitle: 'Mare' },
    {
      id: 'paper-moons',
      type: 'album',
      title: 'Paper Moons',
      subtitle: 'The Lanterns',
    },
    {
      id: 'afterglow',
      type: 'track',
      title: 'Afterglow',
      subtitle: 'Nova Lights',
    },
    { id: 'low-tide', type: 'track', title: 'Low Tide', subtitle: 'Mare' },
    {
      id: 'satellite',
      type: 'track',
      title: 'Satellite',
      subtitle: 'The Lanterns',
    },
    {
      id: 'slow-motion',
      type: 'track',
      title: 'Slow Motion',
      subtitle: 'Sam Rivera',
    },
  ]

  /** Heading of each group of results. */
  const GROUP_LABELS: Record<ResultType, () => string> = {
    track: () => m['examples.music-streaming-app.header.search_tracks'](),
    album: () => m['examples.music-streaming-app.header.search_albums'](),
    playlist: () => m['examples.music-streaming-app.header.search_playlists'](),
  }

  const matches = (text: string, query: string) =>
    text.toLowerCase().includes(query.trim().toLowerCase())

  // Runs during initialization: `useListCollection` holds the filtered items.
  const { collection, filter } = Combobox.useListCollection({
    initialItems: RESULTS,
    itemToValue: (result) => `${result.type}/${result.id}`,
    itemToString: (result) => result.title,
    filter: (_text, query, result) =>
      matches(result.title, query) || matches(result.subtitle, query),
    groupBy: (result) => result.type,
    groupSort: ['track', 'album', 'playlist'],
  })

  let inputValue = $state('')
  let highlightedValue = $state<string | null>(null)

  /** The page of a result, in the current locale. */
  const hrefOf = (result: Result) =>
    localizeHref(`/${result.type}/${result.id}`)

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
      openOnClick
      selectionBehavior="clear"
      {positioning}
      bind:inputValue
      bind:highlightedValue
      onInputValueChange={(details) => filter(details.inputValue)}
      onValueChange={(details) => {
        const [result] = details.items as Result[]
        if (result) navigate(hrefOf(result))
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
              {m['examples.music-streaming-app.header.search_empty']({
                query: inputValue.trim(),
              })}
            </Combobox.Empty>
            {#each collection().group() as [type, results] (type)}
              <Combobox.ItemGroup>
                <Combobox.ItemGroupLabel>
                  {GROUP_LABELS[type as ResultType]()}
                </Combobox.ItemGroupLabel>
                {#each results as result (result.id)}
                  <Combobox.Item item={result}>
                    <Image.Root
                      src={`https://picsum.photos/80?random=${result.id}`}
                      alt=""
                      size="sm"
                      shape="rounded"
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
