<script lang="ts">
  import { Avatar } from '@ark-ui/svelte/avatar'
  import { cx } from 'tailwind-variants/utils'

  import { setAvatarVariants } from './context'
  import { styles } from './styles'

  interface Props extends Avatar.RootProviderProps {}

  let {
    ref = $bindable(null),
    value,
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setAvatarVariants({ slots })
</script>

<Avatar.RootProvider
  bind:ref
  {value}
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Avatar.RootProvider>
