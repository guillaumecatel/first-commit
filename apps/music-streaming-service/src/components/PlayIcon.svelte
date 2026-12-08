<script lang="ts">
  import * as Swap from '@first-commit/svelte/components/swap'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  /** Play and pause icons, swapped with the playback state. */
  interface Props {
    playing: boolean
  }

  let { playing }: Props = $props()
</script>

<Swap.Root
  swap={playing}
  effect="scale"
>
  <Swap.Indicator type="on"><PauseIcon fill="currentColor" /></Swap.Indicator>
  <Swap.Indicator type="off"><PlayIcon fill="currentColor" /></Swap.Indicator>
</Swap.Root>
