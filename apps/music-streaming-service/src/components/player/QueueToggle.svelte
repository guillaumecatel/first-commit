<script lang="ts">
  import * as Toggle from '@first-commit/svelte/components/toggle'
  import ListMusicIcon from '@lucide/svelte/icons/list-music'

  import { ui } from '../../lib/app'
</script>

<!-- Opens the queue drawer; pressed while it is open. -->
<Toggle.Root
  size="sm"
  bind:pressed={() => ui.queueOpen, (open) => (ui.queueOpen = open ?? false)}
  aria-label="Queue"
  ><ListMusicIcon /></Toggle.Root
>
