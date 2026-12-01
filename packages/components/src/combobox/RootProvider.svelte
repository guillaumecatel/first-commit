<script
  lang="ts"
  generics="T extends CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Combobox } from '@ark-ui/svelte/combobox'
  import { cx } from 'tailwind-variants/utils'

  import { setComboboxVariants } from './context'
  import { styles } from './styles'

  interface Props extends Combobox.RootProviderProps<T> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setComboboxVariants({ slots })
</script>

<Combobox.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.RootProvider>
