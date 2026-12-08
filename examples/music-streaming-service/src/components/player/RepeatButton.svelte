<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Swap from '@first-commit/svelte/components/swap'
  import RepeatIcon from '@lucide/svelte/icons/repeat'
  import Repeat1Icon from '@lucide/svelte/icons/repeat-1'

  import { player } from '#/lib/app'
  import { t } from './messages'

  /** Cycles the repeat mode: off, the list, the track. */
</script>

<Button.Root
  variant={player.repeat === 'off' ? 'ghost' : 'subtle'}
  tone="neutral"
  size="sm"
  iconOnly
  aria-label={t(`repeat_${player.repeat}`)}
  onclick={() => player.cycleRepeat()}
>
  <Swap.Root
    swap={player.repeat === 'one'}
    effect="flip"
  >
    <Swap.Indicator type="on"><Repeat1Icon /></Swap.Indicator>
    <Swap.Indicator type="off"><RepeatIcon /></Swap.Indicator>
  </Swap.Root>
</Button.Root>
