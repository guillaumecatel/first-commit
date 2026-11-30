<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import { cx } from 'tailwind-variants/utils'

  import { useCheckboxVariants } from './context'

  interface Props extends Checkbox.IndicatorProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCheckboxVariants()
</script>

<Checkbox.Indicator
  class={cx(tw.slots.indicator(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Indicator>
