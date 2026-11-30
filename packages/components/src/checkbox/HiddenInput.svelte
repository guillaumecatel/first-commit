<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import { cx } from 'tailwind-variants/utils'

  import { useCheckboxVariants } from './context'

  interface Props extends Checkbox.HiddenInputProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCheckboxVariants()
</script>

<Checkbox.HiddenInput
  class={cx(tw.slots.hiddenInput(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.HiddenInput>
