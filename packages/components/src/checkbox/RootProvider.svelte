<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import { cx } from 'tailwind-variants/utils'

  import { setCheckboxVariants } from './context'
  import { styles } from './styles'

  interface Props extends Checkbox.RootProviderProps {}

  let {
    ref = $bindable(null),
    value,
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setCheckboxVariants({ slots })
</script>

<Checkbox.RootProvider
  bind:ref
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.RootProvider>
