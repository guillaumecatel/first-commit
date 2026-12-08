<script lang="ts">
  import * as VisuallyHidden from '@first-commit/svelte/utilities/visually-hidden'

  import * as Player from '../components/player'
  import { library, ui } from '../lib/app'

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

<Player.Clock />
<Player.Bar />
<Player.Queue />
<VisuallyHidden.Root role="status">{ui.status}</VisuallyHidden.Root>
