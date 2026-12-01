<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { useDatePickerVariants } from './context'

  interface Props extends DatePicker.PrevTriggerProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useDatePickerVariants()
</script>

<DatePicker.PrevTrigger
  class={cx(tw.slots.prevTrigger(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.PrevTrigger>
