<script lang="ts">
  import { DatePicker } from '@ark-ui/svelte/date-picker'

  interface Props extends DatePicker.ContextProps {}

  let { children, ...props }: Props = $props()
</script>

<DatePicker.Context {...props}> {@render children?.()} </DatePicker.Context>
