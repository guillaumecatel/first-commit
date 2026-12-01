<script lang="ts">
  import { Avatar } from '@ark-ui/svelte/avatar'
  import { cx } from 'tailwind-variants/utils'

  import { setAvatarVariants } from './context'
  import { styles } from './styles'

  interface Props extends Avatar.RootProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setAvatarVariants({ slots })
</script>

<Avatar.Root
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Avatar.Root>
