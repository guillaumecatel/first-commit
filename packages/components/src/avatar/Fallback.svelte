<script lang="ts">
  import { Avatar } from '@ark-ui/svelte/avatar'
  import { cx } from 'tailwind-variants/utils'

  import { useAvatarVariants } from './context'

  interface Props extends Avatar.FallbackProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useAvatarVariants()
</script>

<Avatar.Fallback
  class={cx(tw.slots.fallback(), className)}
  {...props}
>
  {@render children?.()}
</Avatar.Fallback>
