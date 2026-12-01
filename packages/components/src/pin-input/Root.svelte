<script lang="ts">
  import { PinInput } from '@ark-ui/svelte/pin-input'
  import { cx } from 'tailwind-variants/utils'

  import { setPinInputVariants } from './context'
  import { styles } from './styles'

  interface Props extends PinInput.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setPinInputVariants({ slots })
</script>

<PinInput.Root
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</PinInput.Root>
