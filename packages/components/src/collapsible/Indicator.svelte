<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'
  import { cx } from 'tailwind-variants/utils'

  import { useCollapsibleVariants } from './context'

  interface Props extends Collapsible.IndicatorProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCollapsibleVariants()
</script>

<Collapsible.Indicator
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</Collapsible.Indicator>
