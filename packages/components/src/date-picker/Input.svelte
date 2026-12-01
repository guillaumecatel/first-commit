<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.InputProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.Input
  class={cx(tw.slots.input(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.Input>
