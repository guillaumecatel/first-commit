<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import { cx } from 'tailwind-variants/utils'

  import { useCheckboxVariants } from './context'

  interface Props extends Checkbox.LabelProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCheckboxVariants()
</script>

<Checkbox.Label
  class={cx(tw.slots.label(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Label>
