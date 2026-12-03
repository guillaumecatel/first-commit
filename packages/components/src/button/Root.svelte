<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import type { ButtonVariants } from '../recipes'
  import { styles } from './styles'

  interface Props extends HTMLButtonAttributes, ButtonVariants {
    ref?: HTMLButtonElement | null
  }

  let {
    ref = $bindable(null),
    variant,
    tone,
    size,
    iconOnly,
    type = 'button',
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<button
  bind:this={ref}
  {type}
  class={cx(styles({ variant, tone, size, iconOnly }), className)}
  {...props}
>
  {@render children?.()}
</button>
