<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'
  import { cx } from 'tailwind-variants/utils'

  import { useDrawerVariants } from './context'

  interface Props extends Drawer.SwipeAreaProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useDrawerVariants()
</script>

<Drawer.SwipeArea
  bind:ref
  class={cx(tw.slots.swipeArea(), className)}
  {...props}
>
  {@render children?.()}
</Drawer.SwipeArea>
