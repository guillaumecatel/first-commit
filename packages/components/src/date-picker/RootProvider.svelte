<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { setDatePickerVariants } from './context'
  import { styles } from './styles'

  interface Props extends DatePicker.RootProviderProps {}

  let { value, children, class: className, ...props }: Props = $props()

  const slots = styles()

  setDatePickerVariants({ slots })
</script>

<DatePicker.RootProvider
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.RootProvider>
