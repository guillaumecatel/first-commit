<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { setDrawerVariants } from './context'
  import { styles } from './styles'

  interface Props extends Drawer.RootProps {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    snapPoint = $bindable(),
    children,
    ...props
  }: Props = $props()

  const slots = styles()

  setDrawerVariants({ slots })
</script>

<Drawer.Root
  bind:open
  bind:triggerValue
  bind:snapPoint
  {...props}
>
  {@render children?.()}
</Drawer.Root>
