<script lang="ts">
  import { SegmentGroup } from '@ark-ui/svelte/segment-group'
  import { cx } from 'tailwind-variants/utils'

  import { setSegmentGroupVariants } from './context'
  import { styles } from './styles'

  interface Props extends SegmentGroup.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setSegmentGroupVariants({ slots })
</script>

<SegmentGroup.Root
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</SegmentGroup.Root>
