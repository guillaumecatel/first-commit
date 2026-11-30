<script lang="ts">
  import { Avatar } from '@ark-ui/svelte/avatar'
  import { cx } from 'tailwind-variants/utils'

  import { setAvatarVariants } from './context'
  import { styles } from './styles'

  interface Props extends Avatar.RootProps {}

  let { children, class: className, ...props }: Props = $props()

  const slots = $derived(styles({}))

  setAvatarVariants({
    get slots() {
      return slots
    },
  })
</script>

<Avatar.Root
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Avatar.Root>
