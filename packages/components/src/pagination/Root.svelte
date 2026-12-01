<script lang="ts">
  import { Pagination } from '@ark-ui/svelte/pagination'
  import { cx } from 'tailwind-variants/utils'

  import { setPaginationVariants } from './context'
  import { styles } from './styles'

  interface Props extends Pagination.RootProps {}

  let {
    ref = $bindable(null),
    page = $bindable(),
    pageSize = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setPaginationVariants({ slots })
</script>

<Pagination.Root
  bind:ref
  bind:page
  bind:pageSize
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Pagination.Root>
