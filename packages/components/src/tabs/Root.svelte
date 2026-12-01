<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'
  import { cx } from 'tailwind-variants/utils'

  import { setTabsVariants } from './context'
  import { styles } from './styles'

  interface Props extends Tabs.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setTabsVariants({ slots })
</script>

<Tabs.Root
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Tabs.Root>
