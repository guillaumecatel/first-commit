<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'

  import { setDialogVariants } from './context'
  import { styles } from './styles'

  interface Props extends Dialog.RootProviderProps {}

  let { children, ...props }: Props = $props()

  const slots = styles()

  setDialogVariants({ slots })
</script>

<Dialog.RootProvider {...props}> {@render children?.()} </Dialog.RootProvider>
