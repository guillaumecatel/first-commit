<script lang="ts">
  import { Toc } from '@ark-ui/svelte/toc'
  import { cx } from 'tailwind-variants/utils'

  import { useTocVariants } from './context'

  interface Props extends Toc.ContentProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useTocVariants()
</script>

<Toc.Content
  bind:ref
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Toc.Content>
