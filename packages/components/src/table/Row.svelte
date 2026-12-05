<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  interface Props
    extends HTMLAttributes<HTMLTableRowElement>,
      Pick<VariantProps<typeof styles>, 'interactive' | 'current'> {
    ref?: HTMLTableRowElement | null
  }

  let {
    ref = $bindable(null),
    interactive,
    current,
    children,
    class: className,
    ...props
  }: Props = $props()

  const classes = $derived(
    cx(styles({ interactive, current }).row(), className),
  )
</script>

<tr
  bind:this={ref}
  class={classes}
  {...props}
>
  {@render children?.()}
</tr>
