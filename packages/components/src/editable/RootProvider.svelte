<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import { cx } from 'tailwind-variants/utils'

  import { setEditableVariants } from './context'
  import { styles } from './styles'

  interface Props extends Editable.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setEditableVariants({ slots })
</script>

<Editable.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Editable.RootProvider>
