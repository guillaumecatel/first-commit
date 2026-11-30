<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.ItemGroupProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.ItemGroup
  class={cx(tw.slots.itemGroup(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.ItemGroup>
