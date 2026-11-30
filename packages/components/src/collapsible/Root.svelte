<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'
  import { cx } from 'tailwind-variants/utils'

  import { setCollapsibleVariants } from './context'
  import { styles } from './styles'

  interface Props extends Collapsible.RootProps {}

  let { children, class: className, ...props }: Props = $props()

  const slots = $derived(styles({}))

  setCollapsibleVariants({
    get slots() {
      return slots
    },
  })
</script>

<Collapsible.Root
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Collapsible.Root>
