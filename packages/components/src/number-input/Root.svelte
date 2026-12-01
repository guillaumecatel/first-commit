<script lang="ts">
  import { NumberInput } from '@ark-ui/svelte/number-input'
  import { cx } from 'tailwind-variants/utils'

  import { setNumberInputVariants } from './context'
  import { styles } from './styles'

  interface Props extends NumberInput.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setNumberInputVariants({ slots })
</script>

<NumberInput.Root
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</NumberInput.Root>
