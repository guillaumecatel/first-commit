<script lang="ts">
  import * as MediaPlayer from '@first-commit/svelte/components/media-player'
  import * as Inline from '@first-commit/svelte/layout/inline'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'

  import { keepSwipe } from './keep-swipe'

  /**
   * Mute, and the volume (0 while muted) of the bar: the design system
   * player's own, a compact bar of a fixed width. Inside `MediaPlayer.Root`.
   */
</script>

<Inline.Root
  gap="2xs"
  wrap={false}
  {...keepSwipe}
>
  <MediaPlayer.MuteTrigger>
    {#snippet children({ muted })}
      {#if muted}
        <VolumeXIcon />
      {:else}
        <Volume2Icon />
      {/if}
    {/snippet}
  </MediaPlayer.MuteTrigger>
  <MediaPlayer.Volume />
</Inline.Root>
