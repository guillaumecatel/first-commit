<script lang="ts">
  import { Carousel } from '@ark-ui/svelte/carousel'
  import { cx } from 'tailwind-variants/utils'

  import { setCarouselVariants } from './context'
  import { styles } from './styles'

  interface Props extends Carousel.RootProps {}

  let { children, class: className, ...props }: Props = $props()

  const slots = $derived(styles({}))

  setCarouselVariants({
    get slots() {
      return slots
    },
  })
</script>

<Carousel.Root
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Carousel.Root>
