<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import SkipBackIcon from '@lucide/svelte/icons/skip-back'

  import { player } from '../../lib/app'
</script>

<!-- Back to the start of the track, or the previous track near its start. -->
<Button.Root
  variant="ghost"
  tone="neutral"
  size="sm"
  iconOnly
  aria-label="Previous track"
  disabled={!player.current}
  onclick={() => player.previous()}
  ><SkipBackIcon /></Button.Root
>
