<script lang="ts">
  import * as AudioPlayer from '@first-commit/components/patterns/audio-player'
  import * as Swap from '@first-commit/components/swap'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'
</script>

<AudioPlayer.Volume>
  {#snippet children({ muted })}
    <Swap.Root swap={muted}>
      <Swap.Indicator type="on"><VolumeXIcon /></Swap.Indicator>
      <Swap.Indicator type="off"><Volume2Icon /></Swap.Indicator>
    </Swap.Root>
  {/snippet}
</AudioPlayer.Volume>
