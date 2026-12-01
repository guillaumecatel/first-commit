<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'
  import { cx } from 'tailwind-variants/utils'

  import { setDatePickerVariants } from './context'
  import { styles } from './styles'

  interface Props extends DatePicker.RootProps {}

  let { children, class: className, ...props }: Props = $props()

  const slots = $derived(styles({}))

  setDatePickerVariants({
    get slots() {
      return slots
    },
  })
</script>

<DatePicker.Root
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</DatePicker.Root>
