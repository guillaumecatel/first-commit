<script lang="ts">
  import * as Button from '@guillaumecatel/svelte/components/button'
  import * as Swap from '@guillaumecatel/svelte/components/swap'
  import MoonIcon from '@lucide/svelte/icons/moon'
  import SunIcon from '@lucide/svelte/icons/sun'

  import { m } from '../../../translations/messages.js'

  /**
   * Switches the page between the light and dark themes. The theme is set on
   * `<html>` like the Storybook toolbar does, so portalled content follows.
   * The button reflects the theme actually applied (the toolbar can change
   * it too), and the theme it replaced is restored on unmount.
   */
  let theme = $state<string>()
  // Theme replaced by the first switch, restored by switching back.
  let replaced: string | undefined
  let switched = false
  const dark = $derived(theme === 'dark')

  function apply(next: string) {
    document.documentElement.dataset.theme = next
    theme = next
  }

  function toggle() {
    if (!switched) {
      replaced = theme
      switched = true
    }
    apply(
      dark ? (replaced && replaced !== 'dark' ? replaced : 'light') : 'dark',
    )
  }

  $effect(() => {
    const root = document.documentElement
    theme = root.dataset.theme
    const observer = new MutationObserver(() => {
      theme = root.dataset.theme
    })
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => {
      observer.disconnect()
      if (!switched) return
      if (replaced === undefined) delete root.dataset.theme
      else root.dataset.theme = replaced
    }
  })
</script>

<Button.Root
  variant="ghost"
  tone="neutral"
  iconOnly
  aria-label={m.theme_toggle_label()}
  aria-pressed={dark}
  onclick={toggle}
>
  <Swap.Root
    effect="rotate"
    swap={dark}
  >
    <Swap.Indicator type="on"><MoonIcon /></Swap.Indicator>
    <Swap.Indicator type="off"><SunIcon /></Swap.Indicator>
  </Swap.Root>
</Button.Root>
