<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Box from '@first-commit/svelte/layout/box'
  import * as Stack from '@first-commit/svelte/layout/stack'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { playable } from '#/helpers'
  import type { CollectionTrack } from '#/lib/catalog/types'
  import { initLiked, liked as likedStore } from '#/lib/stores/liked'
  import { play, player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  import TrackList from './TrackList.svelte'

  /**
   * The liked tracks: play them all, or one by one. It follows the store,
   * so a track unliked here leaves the list at once.
   */
  interface Props {
    /** The tracks the server loaded, the most recent first. */
    tracks: CollectionTrack[]
    /** Their ids, as the cookie holds them. */
    liked: readonly string[]
  }

  const { tracks, liked }: Props = $props()

  $effect(() => initLiked(liked))

  const ids = $derived($likedStore ?? liked)
  const shown = $derived(tracks.filter((track) => ids.includes(track.id)))

  const SOURCE = 'liked'
  const loaded = $derived($player.source === SOURCE)
  const playing = $derived(loaded && $player.playing)

  const togglePlay = () => {
    if (loaded) return togglePlaying()
    const [first, ...rest] = shown.filter((track) => track.src).map(playable)
    if (first) play(first, rest, SOURCE)
  }

  const key = 'examples.music-streaming-app.liked'
</script>

{#if shown.length === 0}
  <Box.Root paddingY="2xl">
    <Stack.Root
      gap="md"
      align="start"
    >
      <Heading.Root
        level={2}
        size="md"
      >
        {m[`${key}.empty`]()}
      </Heading.Root>
      <Text.Root tone="muted">{m[`${key}.empty_hint`]()}</Text.Root>
      <Button.Root href={localizeHref('/')}>
        {m['examples.music-streaming-app.library.explore']()}
      </Button.Root>
    </Stack.Root>
  </Box.Root>
{:else}
  <Stack.Root gap="xl">
    <Stack.Root
      gap="md"
      align="start"
    >
      <Text.Root tone="muted">
        {m['examples.music-streaming-app.library.playlist']({
          count: shown.length,
        })}
      </Text.Root>
      <Button.Root
        size="lg"
        onclick={togglePlay}
      >
        {#if playing}
          <PauseIcon fill="currentColor" />
          {m['examples.music-streaming-app.collection.pause']()}
        {:else}
          <PlayIcon fill="currentColor" />
          {m['examples.music-streaming-app.collection.play']()}
        {/if}
      </Button.Root>
    </Stack.Root>
    <TrackList
      tracks={shown}
      source={SOURCE}
      showAlbum
      {liked}
    />
  </Stack.Root>
{/if}
