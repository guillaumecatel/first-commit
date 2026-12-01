<script lang="ts">
  import { Drawer } from '@ark-ui/svelte/drawer'

  import { setDrawerVariants } from './context'
  import { styles } from './styles'

  interface Props extends Drawer.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = styles()

  setDrawerVariants({ slots })
</script>

<Drawer.RootProvider {...props}> {@render children?.()} </Drawer.RootProvider>
