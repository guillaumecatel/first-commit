<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'
  import { cx } from 'tailwind-variants/utils'

  import { useTourVariants } from './context'

  interface Props extends Tour.TitleProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.Title
  bind:ref
  class={cx(tw.slots.title(), className)}
  {...props}
>
  {@render children?.()}
</Tour.Title>
