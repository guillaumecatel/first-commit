<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import { cx } from 'tailwind-variants/utils'

  import { setCheckboxVariants } from './context'
  import { styles } from './styles'

  interface Props extends Checkbox.RootProps {}

  let {
    ref = $bindable(null),
    checked = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setCheckboxVariants({ slots })
</script>

<Checkbox.Root
  bind:ref
  bind:checked
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Root>
