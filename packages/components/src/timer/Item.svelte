<script lang="ts">
  import { Timer } from '@ark-ui/svelte/timer'
  import { cx } from 'tailwind-variants/utils'

  import { useTimerVariants } from './context'

  interface Props extends Timer.ItemProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTimerVariants()
</script>

<Timer.Item
  bind:ref
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</Timer.Item>
