<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import ChevronUpIcon from '@lucide/svelte/icons/chevron-up'

  import { t } from './messages'

  /** Opens the player in full; the focus comes back to it on close. */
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
  size="sm"
  iconOnly
  aria-label={t('open')}
  {onclick}
>
  <ChevronUpIcon />
</Button.Root>
