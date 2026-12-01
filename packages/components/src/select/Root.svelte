<script
  lang="ts"
  generics="T extends CollectionItem = CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Select } from '@ark-ui/svelte/select'
  import { cx } from 'tailwind-variants/utils'

  import { setSelectVariants } from './context'
  import { styles } from './styles'

  interface Props extends Select.RootProps<T> {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    open = $bindable(),
    highlightedValue = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setSelectVariants({ slots })
</script>

<Select.Root
  bind:ref
  bind:value
  bind:open
  bind:highlightedValue
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Select.Root>
