<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.ControlProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.Control
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.Control>
