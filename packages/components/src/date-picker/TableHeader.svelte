<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.TableHeaderProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.TableHeader
  class={cx(tw.slots.tableHeader(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.TableHeader>
