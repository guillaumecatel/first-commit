<script lang="ts">
  import { Slider } from '@ark-ui/svelte/slider'
  import { cx } from 'tailwind-variants/utils'

  import { setSliderVariants } from './context'
  import { styles } from './styles'

  interface Props extends Slider.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setSliderVariants({ slots })
</script>

<Slider.Root
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Slider.Root>
