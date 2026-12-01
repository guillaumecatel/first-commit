<script lang="ts">
  import { ToggleGroup } from '@ark-ui/svelte/toggle-group'
  import { cx } from 'tailwind-variants/utils'

  import { setToggleGroupVariants } from './context'
  import { styles } from './styles'

  interface Props extends ToggleGroup.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setToggleGroupVariants({ slots })
</script>

<ToggleGroup.Root
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</ToggleGroup.Root>
