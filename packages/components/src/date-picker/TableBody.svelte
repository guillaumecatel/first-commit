<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.TableBodyProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.TableBody
  class={cx(tw.slots.tableBody(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.TableBody>
