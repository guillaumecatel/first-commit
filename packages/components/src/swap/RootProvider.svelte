<script lang="ts">
  import { Swap } from '@ark-ui/svelte/swap'
  import { cx } from 'tailwind-variants/utils'

  import { setSwapVariants } from './context'
  import { styles } from './styles'

  interface Props extends Swap.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setSwapVariants({ slots })
</script>

<Swap.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Swap.RootProvider>
