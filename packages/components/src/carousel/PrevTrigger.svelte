<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { useCarouselVariants } from './context'

  interface Props extends Carousel.PrevTriggerProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCarouselVariants()
</script>

<Carousel.PrevTrigger
  class={cx(tw.slots.prevTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.PrevTrigger>
