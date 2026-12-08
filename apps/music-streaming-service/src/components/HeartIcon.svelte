<script lang="ts">
  import * as Swap from '@first-commit/svelte/components/swap'
  import Heart from '@lucide/svelte/icons/heart'

  /** An outlined heart that fills when saved. */
  interface Props {
    on: boolean
  }

  let { on }: Props = $props()
</script>

<Swap.Root
  swap={on}
  effect="scale"
>
  <Swap.Indicator type="on"><Heart fill="currentColor" /></Swap.Indicator>
  <Swap.Indicator type="off"><Heart /></Swap.Indicator>
</Swap.Root>
