<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { playable } from '#/helpers'
  import type { ArtistPage } from '#/lib/catalog/types'
  import { play, player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  /**
   * Actions of an artist page: play its top tracks (or pause them while
   * they play), and follow it.
   */
  interface Props {
    artist: Pick<ArtistPage, 'id' | 'top'>
  }

  const { artist }: Props = $props()

  const source = $derived(`artist/${artist.id}`)
  const loaded = $derived($player.source === source)
  const playing = $derived(loaded && $player.playing)

  // Not kept yet: the library comes later.
  let following = $state(false)

  const togglePlay = () => {
    if (loaded) return togglePlaying()
    const [first, ...rest] = artist.top
      .filter((track) => track.src)
      .map(playable)
    if (first) play(first, rest, source)
  }
</script>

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

<Button.Root
  variant={following ? 'subtle' : 'outline'}
  tone="neutral"
  size="lg"
  aria-pressed={following}
  onclick={() => {
    following = !following
  }}
>
  {following
    ? m['examples.music-streaming-app.artist.following']()
    : m['examples.music-streaming-app.artist.follow']()}
</Button.Root>
