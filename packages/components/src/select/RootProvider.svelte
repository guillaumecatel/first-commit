<script
  lang="ts"
  generics="T extends CollectionItem = CollectionItem"
>
  import type { CollectionItem } from '@ark-ui/svelte/collection'
  import { Select } from '@ark-ui/svelte/select'
  import { cx } from 'tailwind-variants/utils'

  import { setSelectVariants } from './context'
  import { styles } from './styles'

  interface Props extends Select.RootProviderProps<T> {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setSelectVariants({ slots })
</script>

<Select.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Select.RootProvider>
