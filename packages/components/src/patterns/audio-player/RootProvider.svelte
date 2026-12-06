<script lang="ts">
  import type { Snippet } from 'svelte'

  import { setAudioPlayer } from './context'
  import type { AudioPlayerState, AudioPlayerTrack } from './state.svelte'

  /**
   * Shares a player created outside (`new AudioPlayerState()`) with its
   * parts. Several providers can share one player (one per Astro island):
   * render `AudioPlayer.Playback` once, in one of them.
   */
  interface Props<T extends AudioPlayerTrack> {
    value: AudioPlayerState<T>
    children?: Snippet
  }

  let { value, children }: Props<AudioPlayerTrack> = $props()

  // svelte-ignore state_referenced_locally
  setAudioPlayer(value)
</script>

{@render children?.()}
