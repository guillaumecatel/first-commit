<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.TableCellTriggerProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.TableCellTrigger
  class={cx(tw.slots.tableCellTrigger(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.TableCellTrigger>
