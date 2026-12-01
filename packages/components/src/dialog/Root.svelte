<script lang="ts">
  import { Dialog } from '@ark-ui/svelte/dialog'

  import { setDialogVariants } from './context'
  import { styles } from './styles'

  interface Props extends Dialog.RootProps {}

  let {
    open = $bindable(),
    triggerValue = $bindable(),
    children,
    ...props
  }: Props = $props()

  const slots = styles()

  setDialogVariants({ slots })
</script>

<Dialog.Root
  bind:open
  bind:triggerValue
  {...props}
>
  {@render children?.()}
</Dialog.Root>
