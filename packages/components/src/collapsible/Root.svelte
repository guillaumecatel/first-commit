<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'
  import { cx } from 'tailwind-variants/utils'

  import { setCollapsibleVariants } from './context'
  import { styles } from './styles'

  interface Props extends Collapsible.RootProps {}

  let {
    ref = $bindable(null),
    open = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setCollapsibleVariants({ slots })
</script>

<Collapsible.Root
  bind:ref
  bind:open
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Collapsible.Root>
