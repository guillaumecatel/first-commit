<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import ChevronUpIcon from '@lucide/svelte/icons/chevron-up'

  import { trackHref } from '../../data/catalog'
  import { player } from '../../lib/app'
</script>

<!-- Opens the page of the track playing: the click on the bar does it with a
     pointer. -->
<Button.Root
  href={player.current ? trackHref(player.current.id) : ''}
  variant="ghost"
  tone="neutral"
  size="sm"
  iconOnly
  aria-label="Open the player"
  disabled={!player.current}
  ><ChevronUpIcon /></Button.Root
>
