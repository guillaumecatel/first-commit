<script
  lang="ts"
  generics="T extends AudioPlayerTrack"
>
  import type { Snippet } from 'svelte'

  import { useAudioPlayer } from './context'
  import type { AudioPlayerState, AudioPlayerTrack } from './state.svelte'

  /** Renders its children with the player: its track, state and actions. */
  interface Props {
    children: Snippet<[AudioPlayerState<T>]>
  }

  let { children }: Props = $props()

  const player = useAudioPlayer<T>()
</script>

{@render children(player)}
