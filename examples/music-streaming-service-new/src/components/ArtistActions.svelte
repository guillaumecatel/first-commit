<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { playable } from '#/helpers'
  import { type ArtistPage, artistItem } from '#/lib/catalog/types'
  import { isSaved, library } from '#/lib/stores/library'
  import { toggleInLibrary } from '#/lib/stores/library-actions'
  import { play, player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  /**
   * Actions of an artist page: play its top tracks (or pause them while
   * they play), and follow it (in the library).
   */
  interface Props {
    artist: Pick<ArtistPage, 'id' | 'name' | 'thumbnail' | 'top'>
    /** Followed, as the server rendered it. */
    following?: boolean
  }

  const { artist, following: followingOnServer = false }: Props = $props()

  const source = $derived(`artist/${artist.id}`)
  const loaded = $derived($player.source === source)
  const playing = $derived(loaded && $player.playing)

  /** The store once handed over by the layout, the server's until then. */
  const following = $derived(
    $library
      ? isSaved($library, { type: 'artist', id: artist.id })
      : followingOnServer,
  )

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
  onclick={() => toggleInLibrary(artistItem(artist))}
>
  {following
    ? m['examples.music-streaming-app.artist.following']()
    : m['examples.music-streaming-app.artist.follow']()}
</Button.Root>
