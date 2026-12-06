<script lang="ts">
  import * as Button from '@first-commit/components/button'
  import * as AudioPlayer from '@first-commit/components/patterns/audio-player'
  import { formatTime } from '@first-commit/components/patterns/audio-player'
  import * as Stack from '@first-commit/components/stack'
  import * as Table from '@first-commit/components/table'
  import * as Text from '@first-commit/components/text'
  import * as VisuallyHidden from '@first-commit/components/visually-hidden'
  import HeartIcon from '../components/HeartIcon.svelte'
  import * as Player from '../components/player'
  import {
    findCollection,
    formatNumber,
    TRACKS,
    type Track,
  } from '../data/catalog'
  import { library, player, ui } from '../lib/app'

  /**
   * Tracks of a collection (`collection`), of search results (`trackIds`)
   * or the liked tracks (`liked`). A track of a collection plays the
   * collection from it; any other track plays its album from it.
   */
  interface Props {
    collection?: string
    trackIds?: string[]
    liked?: boolean
    /** Name of the table. */
    label: string
    /** Shows the number of plays (albums). */
    plays?: boolean
  }

  let {
    collection,
    trackIds,
    liked = false,
    label,
    plays = false,
  }: Props = $props()

  interface Row {
    track: Track
    tracks: readonly Track[]
    index: number
    source: string
  }

  const byId = (id: string) => TRACKS.find((track) => track.id === id)

  /** Plays the track from its album. */
  const fromAlbum = (track: Track): Row => {
    const album = findCollection(track.album)
    const tracks = album?.tracks ?? [track]
    return {
      track,
      tracks,
      index: tracks.findIndex((item) => item.id === track.id),
      source: album?.id ?? track.album,
    }
  }

  const rows = $derived.by((): Row[] => {
    if (collection) {
      const found = findCollection(collection)
      return (found?.tracks ?? []).map((track, index, tracks) => ({
        track,
        tracks,
        index,
        source: collection,
      }))
    }
    if (liked) {
      const tracks = [...library.liked]
        .map(byId)
        .filter((track) => track !== undefined)
      return tracks.map((track, index) => ({
        track,
        tracks,
        index,
        source: 'liked',
      }))
    }
    return (trackIds ?? [])
      .map(byId)
      .filter((track) => track !== undefined)
      .map(fromAlbum)
  })

  $effect(() => library.restore())

  /**
   * A click on a row plays (or pauses) its track, unless it hit one of the
   * row's buttons or ended a text selection. The play button keeps it
   * reachable with the keyboard.
   */
  function playRow(event: MouseEvent, row: Row) {
    const target = event.target
    if (target instanceof Element && target.closest('button, a')) return
    if (getSelection()?.isCollapsed === false) return
    player.toggleList(row.tracks, { index: row.index, source: row.source })
  }

  function like(track: Track) {
    library.toggleLiked(track.id)
    ui.announce(
      library.liked.has(track.id)
        ? `${track.title} saved to your liked tracks`
        : `${track.title} removed from your liked tracks`,
    )
  }
</script>

<!-- The parts of the player read the app's player. -->
<AudioPlayer.RootProvider value={player}>
  <Table.Root spaced>
    <Table.Caption captionHidden>{label}</Table.Caption>
    <Table.Header>
      <Table.Row>
        <Table.HeaderCell fit>#</Table.HeaderCell>
        <Table.HeaderCell>Title</Table.HeaderCell>
        {#if plays}
          <Table.HeaderCell
            align="end"
            fit
            hideBelow="md"
            >Plays</Table.HeaderCell
          >
        {/if}
        <Table.HeaderCell fit
          ><VisuallyHidden.Root>Saved</VisuallyHidden.Root></Table.HeaderCell
        >
        <Table.HeaderCell
          align="end"
          fit
          >Duration</Table.HeaderCell
        >
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#each rows as row (`${row.source}:${row.track.id}`)}
        <Table.Row
          interactive
          current={player.isCurrent(row.track, row.source)}
          onclick={(event) => playRow(event, row)}
        >
          <Table.Cell>
            <Player.PlayButton
              tracks={row.tracks}
              index={row.index}
              source={row.source}
              label="Play {row.track.title}"
              variant="ghost"
              tone="neutral"
              size="sm"
            />
          </Table.Cell>
          <Table.Cell>
            <Stack.Root gap="none">
              <Text.Root
                variant="body-sm"
                truncate
                >{row.track.title}</Text.Root
              >
              <Text.Root
                variant="caption"
                tone="muted"
                truncate
                >{row.track.artist}</Text.Root
              >
            </Stack.Root>
          </Table.Cell>
          {#if plays}
            <Table.Cell
              align="end"
              numeric
              hideBelow="md"
              >{formatNumber(row.track.plays)}</Table.Cell
            >
          {/if}
          <Table.Cell align="end">
            <Button.Root
              variant="ghost"
              tone="neutral"
              size="sm"
              iconOnly
              aria-label="Save {row.track.title}"
              aria-pressed={library.liked.has(row.track.id)}
              onclick={() => like(row.track)}
            >
              <HeartIcon on={library.liked.has(row.track.id)} />
            </Button.Root>
          </Table.Cell>
          <Table.Cell
            align="end"
            numeric
            >{formatTime(row.track.duration)}</Table.Cell
          >
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>
</AudioPlayer.RootProvider>
