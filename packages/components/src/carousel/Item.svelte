<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.ItemProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.Item
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.Item>
