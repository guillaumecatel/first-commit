<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'
  import { cx } from 'tailwind-variants/utils'

  import { setPaginationVariants } from './context'
  import { styles } from './styles'

  interface Props extends Pagination.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setPaginationVariants({ slots })
</script>

<Pagination.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.RootProvider>
