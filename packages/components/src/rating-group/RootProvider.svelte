<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'
  import { cx } from 'tailwind-variants/utils'

  import { setRatingGroupVariants } from './context'
  import { styles } from './styles'

  interface Props extends RatingGroup.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setRatingGroupVariants({ slots })
</script>

<RatingGroup.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</RatingGroup.RootProvider>
