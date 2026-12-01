<script lang="ts">
  import { RatingGroup } from '@ark-ui/svelte/rating-group'
  import { cx } from 'tailwind-variants/utils'

  import { setRatingGroupVariants } from './context'
  import { styles } from './styles'

  interface Props extends RatingGroup.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setRatingGroupVariants({ slots })
</script>

<RatingGroup.Root
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</RatingGroup.Root>
