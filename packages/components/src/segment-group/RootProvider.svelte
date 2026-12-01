<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'
  import { cx } from 'tailwind-variants/utils'

  import { setSegmentGroupVariants } from './context'
  import { styles } from './styles'

  interface Props extends SegmentGroup.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setSegmentGroupVariants({ slots })
</script>

<SegmentGroup.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</SegmentGroup.RootProvider>
