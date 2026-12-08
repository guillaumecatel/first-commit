<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Icon from '@first-commit/svelte/components/icon'
  import ArrowLeftIcon from '@lucide/svelte/icons/arrow-left'

  /** Back to the previous page of the visit, when there is one. */
  let canGoBack = $state(false)

  $effect(() => {
    canGoBack = history.length > 1
  })
</script>

<Button.Root
  variant="ghost"
  tone="neutral"
  size="sm"
  iconOnly
  aria-label="Back"
  disabled={!canGoBack}
  onclick={() => history.back()}
>
  <Icon.Root
    size="sm"
    mirror
    ><ArrowLeftIcon /></Icon.Root
  >
</Button.Root>
