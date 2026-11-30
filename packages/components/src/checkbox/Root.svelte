<script lang="ts">
  import { Checkbox } from '@ark-ui/svelte/checkbox'
  import { cx } from 'tailwind-variants/utils'

  import { setCheckboxVariants } from './context'
  import { styles } from './styles'

  interface Props extends Checkbox.RootProps {}

  let { children, class: className, ...props }: Props = $props()

  const slots = $derived(styles({}))

  setCheckboxVariants({
    get slots() {
      return slots
    },
  })
</script>

<Checkbox.Root
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Checkbox.Root>
