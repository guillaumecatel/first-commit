<script lang="ts">
  import * as Image from '@first-commit/svelte/components/image'
  import * as Item from '@first-commit/svelte/components/item'
  import * as MediaPlayer from '@first-commit/svelte/components/media-player'
  import * as Swap from '@first-commit/svelte/components/swap'
  import * as Table from '@first-commit/svelte/components/table'
  import * as Text from '@first-commit/svelte/components/text'
  import AudioLinesIcon from '@lucide/svelte/icons/audio-lines'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { playable } from '#/helpers'
  import type { Collection, CollectionTrack } from '#/lib/catalog/types'
  import { play, player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  /**
   * The tracks of an album or a playlist, one row each: the cover of the
   * track, its title and artist, (its album in a playlist) and its length.
   *
   * A play button lies over the cover, shown while the row is hovered or
   * focused. The track playing shows audio lines there instead, swapped
   * for pause while hovered. A click anywhere on a row plays its track (or
   * pauses it), unless it ended a text selection.
   */
  interface Props {
    collection: Collection
  }

  const { collection }: Props = $props()

  const key = 'examples.music-streaming-app.collection'

  /** The row under the pointer or holding the focus. */
  let hovered = $state<string | null>(null)

  const isCurrent = (track: CollectionTrack) => $player.current?.id === track.id
  const isPlaying = (track: CollectionTrack) =>
    isCurrent(track) && $player.playing

  /** Plays the track, then the rest of the list. */
  const toggle = (track: CollectionTrack) => {
    if (isCurrent(track)) return togglePlaying()
    const index = collection.tracks.indexOf(track)
    play(
      playable(track),
      collection.tracks.slice(index + 1).map(playable),
      `${collection.type}/${collection.id}`,
    )
  }

  const playRow = (event: MouseEvent, track: CollectionTrack) => {
    const target = event.target
    if (target instanceof Element && target.closest('button, a')) return
    if (getSelection()?.isCollapsed === false) return
    toggle(track)
  }

  const label = (track: CollectionTrack) =>
    isPlaying(track)
      ? m['examples.music-streaming-app.home.pause']({ title: track.title })
      : m['examples.music-streaming-app.home.play']({ title: track.title })
</script>

<Table.Root spaced>
  <Table.Caption captionHidden>{m[`${key}.tracklist`]()}</Table.Caption>
  <Table.Header>
    <Table.Row>
      <Table.HeaderCell>{m[`${key}.title`]()}</Table.HeaderCell>
      {#if collection.type === 'playlist'}
        <Table.HeaderCell hideBelow="md"
          >{m[`${key}.album`]()}</Table.HeaderCell
        >
      {/if}
      <Table.HeaderCell
        align="end"
        fit
      >
        {m[`${key}.duration`]()}
      </Table.HeaderCell>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each collection.tracks as track (track.id)}
      {@const playing = isPlaying(track)}
      {@const active = hovered === track.id}
      <Table.Row
        interactive
        current={isCurrent(track)}
        onclick={(event) => playRow(event, track)}
        onpointerenter={() => (hovered = track.id)}
        onpointerleave={() => (hovered = null)}
        onfocusin={() => (hovered = track.id)}
        onfocusout={() => (hovered = null)}
      >
        <Table.Cell>
          <Item.Root>
            <Item.Media>
              <Image.Root
                src={track.cover}
                alt=""
                size="sm"
                shape="rounded"
              />
              <Item.MediaOverlay
                as="button"
                shape="rounded"
                visible={active || playing}
                aria-label={label(track)}
                onclick={() => toggle(track)}
              >
                {#if playing}
                  <!-- Audio lines while it plays, pause under the pointer. -->
                  <Swap.Root swap={active}>
                    <Swap.Indicator type="on">
                      <PauseIcon fill="currentColor" />
                    </Swap.Indicator>
                    <Swap.Indicator type="off">
                      <AudioLinesIcon />
                    </Swap.Indicator>
                  </Swap.Root>
                {:else}
                  <PlayIcon fill="currentColor" />
                {/if}
              </Item.MediaOverlay>
            </Item.Media>
            <Item.Content>
              <Item.Title>{track.title}</Item.Title>
              <Item.Description>{track.artist}</Item.Description>
            </Item.Content>
          </Item.Root>
        </Table.Cell>
        {#if collection.type === 'playlist'}
          <Table.Cell hideBelow="md">
            <Text.Root
              variant="body-sm"
              tone="muted"
              truncate
            >
              {track.album}
            </Text.Root>
          </Table.Cell>
        {/if}
        <Table.Cell
          align="end"
          numeric
        >
          {MediaPlayer.formatTime(track.duration)}
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
