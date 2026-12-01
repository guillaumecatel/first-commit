<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { setCarouselVariants } from './context'
  import { styles } from './styles'

  interface Props extends Carousel.RootProviderProps {}

  let {
    ref = $bindable(null),
    value,
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setCarouselVariants({ slots })
</script>

<Carousel.RootProvider
  bind:ref
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.RootProvider>
