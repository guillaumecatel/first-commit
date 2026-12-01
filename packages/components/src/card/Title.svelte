<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { useCardVariants } from './context'

  interface Props extends HTMLAttributes<HTMLHeadingElement> {
    ref?: HTMLHeadingElement | null
  }

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useCardVariants()
</script>

<h3
  bind:this={ref}
  class={cx(tw.slots.title(), className)}
  {...props}
>
  {@render children?.()}
</h3>
