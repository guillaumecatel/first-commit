<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.IndicatorGroupProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.IndicatorGroup
  class={cx(tw.slots.indicatorGroup(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.IndicatorGroup>
