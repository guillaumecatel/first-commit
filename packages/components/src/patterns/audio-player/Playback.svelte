<script lang="ts">
  import { useAudioPlayer } from './context'

  /**
   * Plays the tracks: a clock advances the playback of the tracks without
   * media (`src`), by the second. Renders nothing; one per player.
   */
  const player = useAudioPlayer()

  $effect(() => {
    if (!player.playing || player.current?.src) return
    const timer = setInterval(() => player.tick(1), 1000)
    return () => clearInterval(timer)
  })
</script>
