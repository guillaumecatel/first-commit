<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'

  import { t } from './messages'

  /** Closes the player opened in full; it takes the focus on open. */
  interface Props {
    ref?: HTMLButtonElement | null
    onclick: () => void
  }

  let { ref = $bindable(null), onclick }: Props = $props()
</script>

<Button.Root
  bind:ref
  variant="ghost"
  tone="neutral"
  iconOnly
  aria-label={t('close')}
  {onclick}
>
  <ChevronDownIcon />
</Button.Root>
