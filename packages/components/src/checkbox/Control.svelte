<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import { cx } from 'tailwind-variants/utils'

  import { useCheckboxVariants } from './context'

  interface Props extends Checkbox.ControlProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCheckboxVariants()
</script>

<Checkbox.Control
  class={cx(tw.slots.control(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Control>
