<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'
  import { cx } from 'tailwind-variants/utils'

  import { setSliderVariants } from './context'
  import { styles } from './styles'

  interface Props extends Slider.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setSliderVariants({ slots })
</script>

<Slider.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Slider.RootProvider>
