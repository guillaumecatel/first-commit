<script lang="ts">
  import * as Toggle from '@first-commit/svelte/components/toggle'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'

  import { player } from '#/lib/app'
  import { control } from './messages'

  /** Mutes and unmutes the player: pressed while muted. */
</script>

<Toggle.Root
  size="sm"
  bind:pressed={() => player.muted, (muted) => (player.muted = muted ?? false)}
  aria-label={control('mute')}
>
  {#if player.muted}
    <VolumeXIcon />
  {:else}
    <Volume2Icon />
  {/if}
</Toggle.Root>
