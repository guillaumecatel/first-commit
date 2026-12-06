<script lang="ts">
  import * as AudioPlayer from '@first-commit/components/patterns/audio-player'
  import * as Swap from '@first-commit/components/swap'
  import RepeatIcon from '@lucide/svelte/icons/repeat'
  import Repeat1Icon from '@lucide/svelte/icons/repeat-1'
</script>

<!-- The icon flips to the "track" one in that mode. -->
<AudioPlayer.RepeatButton size="sm">
  {#snippet children({ mode })}
    <Swap.Root
      swap={mode === 'one'}
      effect="flip"
    >
      <Swap.Indicator type="on"><Repeat1Icon /></Swap.Indicator>
      <Swap.Indicator type="off"><RepeatIcon /></Swap.Indicator>
    </Swap.Root>
  {/snippet}
</AudioPlayer.RepeatButton>
