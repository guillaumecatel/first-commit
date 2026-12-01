<script lang="ts">
  import { ToggleGroup } from '@ark-ui/svelte/toggle-group'
  import { cx } from 'tailwind-variants/utils'

  import { setToggleGroupVariants } from './context'
  import { styles } from './styles'

  interface Props extends ToggleGroup.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setToggleGroupVariants({ slots })
</script>

<ToggleGroup.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</ToggleGroup.RootProvider>
