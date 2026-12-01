<script lang="ts">
  import { Toggle } from '@ark-ui/svelte/toggle'
  import { cx } from 'tailwind-variants/utils'

  import { setToggleVariants } from './context'
  import { styles } from './styles'

  interface Props extends Toggle.RootProps {}

  let {
    ref = $bindable(null),
    pressed = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setToggleVariants({ slots })
</script>

<Toggle.Root
  bind:ref
  bind:pressed
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Toggle.Root>
