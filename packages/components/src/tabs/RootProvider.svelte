<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'
  import { cx } from 'tailwind-variants/utils'

  import { setTabsVariants } from './context'
  import { styles } from './styles'

  interface Props extends Tabs.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setTabsVariants({ slots })
</script>

<Tabs.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Tabs.RootProvider>
