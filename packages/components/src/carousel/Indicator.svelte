<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.IndicatorProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.Indicator
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.Indicator>
