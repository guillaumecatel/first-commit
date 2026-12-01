<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'
  import { cx } from 'tailwind-variants/utils'

  import { useTocVariants } from './context'

  interface Props extends Toc.IndicatorProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTocVariants()
</script>

<Toc.Indicator
  bind:ref
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</Toc.Indicator>
