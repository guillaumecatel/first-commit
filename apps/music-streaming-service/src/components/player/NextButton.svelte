<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import SkipForwardIcon from '@lucide/svelte/icons/skip-forward'

  import { player } from '../../lib/app'
</script>

<!-- The queue first, then the rest of the list. -->
<Button.Root
  variant="ghost"
  tone="neutral"
  size="sm"
  iconOnly
  aria-label="Next track"
  disabled={!player.current}
  onclick={() => player.next()}
  ><SkipForwardIcon /></Button.Root
>
