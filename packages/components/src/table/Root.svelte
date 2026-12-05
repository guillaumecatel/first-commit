<script lang="ts">
  import type { HTMLTableAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props extends HTMLTableAttributes {
    ref?: HTMLTableElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(cx(styles().root(), className))
</script>

<table
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</table>
