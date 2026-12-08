<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Swap from '@first-commit/svelte/components/swap'
  import MoonIcon from '@lucide/svelte/icons/moon'
  import SunIcon from '@lucide/svelte/icons/sun'

  /**
   * Switches between the light and dark themes. The choice is kept in
   * `localStorage` and applied on `<html>` before the first paint by the
   * layout; without a choice, the theme follows the system.
   */
  let dark = $state(false)

  $effect(() => {
    const root = document.documentElement
    dark =
      root.dataset.theme === 'dark' ||
      (root.dataset.theme === undefined &&
        matchMedia('(prefers-color-scheme: dark)').matches)
  })

  function toggle() {
    dark = !dark
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    localStorage.setItem('tonal:theme', theme)
  }
</script>

<Button.Root
  variant="ghost"
  tone="neutral"
  iconOnly
  aria-label="Dark theme"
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
