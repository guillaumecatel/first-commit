<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { setDatePickerVariants } from './context'
  import { styles } from './styles'

  interface Props extends DatePicker.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    focusedValue = $bindable(),
    open = $bindable(),
    view = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setDatePickerVariants({ slots })
</script>

<DatePicker.Root
  bind:ref
  bind:value
  bind:focusedValue
  bind:open
  bind:view
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.Root>
