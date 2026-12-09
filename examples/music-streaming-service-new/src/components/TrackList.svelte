<script lang="ts">
  import * as Image from '@first-commit/svelte/components/image'
  import * as Item from '@first-commit/svelte/components/item'
  import * as Link from '@first-commit/svelte/components/link'
  import * as MediaPlayer from '@first-commit/svelte/components/media-player'
  import * as Swap from '@first-commit/svelte/components/swap'
  import * as Table from '@first-commit/svelte/components/table'
  import * as Text from '@first-commit/svelte/components/text'
  import * as VisuallyHidden from '@first-commit/svelte/utilities/visually-hidden'
  import AudioLinesIcon from '@lucide/svelte/icons/audio-lines'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { playable } from '#/helpers'
  import type { CollectionTrack } from '#/lib/catalog/types'
  import { initLiked } from '#/lib/stores/liked'
  import { play, player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import LikeButton from './LikeButton.svelte'

  /**
   * Tracks, one row each (an album, a playlist, the top tracks of an
   * artist, search results): the cover of the track, its title and artist
   * (a link to its page), its album (`showAlbum`) and its length.
   *
   * A play button lies over the cover, shown while the row is hovered or
   * focused. The track playing shows audio lines there instead, swapped
   * for pause while hovered. A click anywhere on a row plays its track (or
   * pauses it), unless it ended a text selection.
   */
  interface Props {
    tracks: CollectionTrack[]
    /** What they belong to (`{type}/{id}`), for the player. */
    source?: string | null
    /** Shows the album of each track (a link to its page), from `md` up. */
    showAlbum?: boolean
    /** The liked tracks, as the server rendered them (their cookie). */
    liked?: readonly string[]
  }

  const {
    tracks,
    source = null,
    showAlbum = false,
    liked = [],
  }: Props = $props()

  $effect(() => initLiked(liked))

  const key = 'examples.music-streaming-app.collection'

  /** The row under the pointer or holding the focus. */
  let hovered = $state<string | null>(null)

  const isCurrent = (track: CollectionTrack) => $player.current?.id === track.id
  const isPlaying = (track: CollectionTrack) =>
    isCurrent(track) && $player.playing

  /** Plays the track, then the rest of the list. */
  const toggle = (track: CollectionTrack) => {
    if (isCurrent(track)) return togglePlaying()
    const index = tracks.indexOf(track)
    play(playable(track), tracks.slice(index + 1).map(playable), source)
  }

  const playRow = (event: MouseEvent, track: CollectionTrack) => {
    const target = event.target
    if (target instanceof Element && target.closest('button, a')) return
    if (getSelection()?.isCollapsed === false) return
    toggle(track)
  }

  /**
   * The text columns (the track, its album) share the room the narrow ones
   * leave, and their text truncates: a cell otherwise grows to its whole
   * text, and the table past the screen.
   */
  const SHRINK = 'max-width: 0'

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
      {#if showAlbum}
        <Table.HeaderCell hideBelow="md"
          >{m[`${key}.album`]()}</Table.HeaderCell
        >
      {/if}
      <Table.HeaderCell fit>
        <VisuallyHidden.Root>
          {m['examples.music-streaming-app.liked.title']()}
        </VisuallyHidden.Root>
      </Table.HeaderCell>
      <Table.HeaderCell
        align="end"
        fit
      >
        {m[`${key}.duration`]()}
      </Table.HeaderCell>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each tracks as track (track.id)}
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
        <Table.Cell style={SHRINK}>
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
              <Item.Description>
                <Link.Root
                  href={localizeHref(`/artist/${track.artistId}`)}
                  tone="muted"
                  underline="hover"
                >
                  {track.artist}
                </Link.Root>
              </Item.Description>
            </Item.Content>
          </Item.Root>
        </Table.Cell>
        {#if showAlbum}
          <Table.Cell
            hideBelow="md"
            style={SHRINK}
          >
            <Text.Root
              variant="body-sm"
              tone="muted"
              truncate
            >
              <Link.Root
                href={localizeHref(`/album/${track.albumId}`)}
                tone="muted"
                underline="hover"
              >
                {track.album}
              </Link.Root>
            </Text.Root>
          </Table.Cell>
        {/if}
        <Table.Cell fit>
          <LikeButton
            {track}
            initial={liked}
          />
        </Table.Cell>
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
