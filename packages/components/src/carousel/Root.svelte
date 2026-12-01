<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { setCarouselVariants } from './context'
  import { styles } from './styles'

  interface Props extends Carousel.RootProps {}

  let {
    ref = $bindable(null),
    page = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setCarouselVariants({ slots })
</script>

<Carousel.Root
  bind:ref
  bind:page
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.Root>
