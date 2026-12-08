<script lang="ts">
  import * as Toggle from '@first-commit/svelte/components/toggle'
  import ShuffleIcon from '@lucide/svelte/icons/shuffle'

  import { player } from '../../lib/app'
</script>

<!-- Shuffles the list; the current track keeps playing. -->
<Toggle.Root
  size="sm"
  bind:pressed={() => player.shuffle, (on) => (player.shuffle = on ?? false)}
  aria-label="Shuffle"
  ><ShuffleIcon /></Toggle.Root
>
