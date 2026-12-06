<script lang="ts">
  import { type Snippet, untrack } from 'svelte'

  import { setAudioPlayer } from './context'
  import Playback from './Playback.svelte'
  import {
    type AudioPlayerOptions,
    AudioPlayerState,
    type AudioPlayerTrack,
  } from './state.svelte'

  /**
   * A player of its own, loaded with `tracks`: its parts share it, and it
   * plays them. To share one player between islands (Astro), create an
   * `AudioPlayerState` and give it to a `RootProvider` in each.
   */
  interface Props extends AudioPlayerOptions {
    /** The list loaded at first. */
    tracks?: readonly AudioPlayerTrack[]
    /** Id of what the list is (an album, a playlist). */
    source?: string
    /** The player, to drive it from outside (bindable, read-only). */
    value?: AudioPlayerState
    children?: Snippet
  }

  let {
    tracks,
    source,
    value = $bindable(),
    children,
    ...options
  }: Props = $props()

  // Created once: later props do not replace the player.
  const player = untrack(() => {
    const created = new AudioPlayerState(options)
    if (tracks) created.load(tracks, { source })
    return created
  })
  value = player
  setAudioPlayer(player)
</script>

<Playback />
{@render children?.()}
