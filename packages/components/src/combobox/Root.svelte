<script
  lang="ts"
  generics="T extends CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Combobox } from '@ark-ui/svelte/combobox'
  import { cx } from 'tailwind-variants/utils'

  import { setComboboxVariants } from './context'
  import { styles } from './styles'

  interface Props extends Combobox.RootProps<T> {}

  let {
    ref = $bindable(null),
    open = $bindable(),
    value = $bindable(),
    inputValue = $bindable(),
    highlightedValue = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setComboboxVariants({ slots })
</script>

<Combobox.Root
  bind:ref
  bind:open
  bind:value
  bind:inputValue
  bind:highlightedValue
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.Root>
