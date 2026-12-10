<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { playable } from '#/helpers'
  import type { CollectionTrack } from '#/lib/catalog/types'
  import { play, player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  /**
   * Plays a list from its first track (those with a preview), or pauses it
   * while it plays: the main action of a page of tracks.
   */
  interface Props {
    tracks: readonly CollectionTrack[]
    /** What they belong to (`{type}/{id}`, `liked`), for the player. */
    source: string
  }

  const { tracks, source }: Props = $props()

  const loaded = $derived($player.source === source)
  const playing = $derived(loaded && $player.playing)

  const toggle = () => {
    if (loaded) return togglePlaying()
    const [first, ...rest] = tracks.filter((track) => track.src).map(playable)
    if (first) play(first, rest, source)
  }
</script>

<Button.Root
  size="lg"
  onclick={toggle}
>
  {#if playing}
    <PauseIcon fill="currentColor" />
    {m['examples.music-streaming-app.collection.pause']()}
  {:else}
    <PlayIcon fill="currentColor" />
    {m['examples.music-streaming-app.collection.play']()}
  {/if}
</Button.Root>
