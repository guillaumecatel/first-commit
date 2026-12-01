<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.PositionerProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.Positioner
  class={cx(tw.slots.positioner(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.Positioner>
