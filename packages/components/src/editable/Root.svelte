<script lang="ts">
  import { Editable } from '@ark-ui/svelte/editable'
  import { cx } from 'tailwind-variants/utils'

  import { setEditableVariants } from './context'
  import { styles } from './styles'

  interface Props extends Editable.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    edit = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setEditableVariants({ slots })
</script>

<Editable.Root
  bind:ref
  bind:value
  bind:edit
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Editable.Root>
