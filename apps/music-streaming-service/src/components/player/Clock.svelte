<script lang="ts">
  import { player } from '../../lib/app'

  // Tracks without media (the catalog has no audio files yet): a clock
  // advances the playback in their place. `Audio` plays tracks with a `src`.
  $effect(() => {
    if (!player.playing || player.current?.src) return
    const timer = setInterval(() => player.tick(1), 1000)
    return () => clearInterval(timer)
  })
</script>
