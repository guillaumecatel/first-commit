<script lang="ts">
  import { Tour } from '@ark-ui/svelte/tour'
  import { cx } from 'tailwind-variants/utils'

  import { useTourVariants } from './context'

  interface Props extends Tour.DescriptionProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTourVariants()
</script>

<Tour.Description
  bind:ref
  class={cx(tw.slots.description(), className)}
  {...props}
>
  {@render children?.()}
</Tour.Description>
