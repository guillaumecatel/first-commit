<script lang="ts">
  import * as AudioPlayer from '@first-commit/components/patterns/audio-player'
  import * as VisuallyHidden from '@first-commit/components/visually-hidden'

  import * as Player from '../components/player'
  import { library, player, ui } from '../lib/app'

  // Persisted from page to page (`transition:persist`): the queue drawer,
  // portalled into the swapped body, closes on navigation.
  $effect(() => {
    library.restore()
    const close = () => {
      ui.queueOpen = false
    }
    document.addEventListener('astro:before-swap', close)
    return () => document.removeEventListener('astro:before-swap', close)
  })
</script>

<!-- The parts of the player read the app's player, played here: the bar
     is on every page. -->
<AudioPlayer.RootProvider value={player}>
  <AudioPlayer.Playback />
  <Player.Bar />
  <Player.Queue />
  <VisuallyHidden.Root role="status">{ui.status}</VisuallyHidden.Root>
</AudioPlayer.RootProvider>
