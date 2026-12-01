<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.RangeTextProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.RangeText
  class={cx(tw.slots.rangeText(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.RangeText>
