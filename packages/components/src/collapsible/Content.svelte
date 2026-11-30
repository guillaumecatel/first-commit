<script lang="ts">
  import { Collapsible } from '@ark-ui/svelte/collapsible'
  import { cx } from 'tailwind-variants/utils'

  import { useCollapsibleVariants } from './context'

  interface Props extends Collapsible.ContentProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useCollapsibleVariants()
</script>

<Collapsible.Content
  class={cx(tw.slots.content(), className)}
  {...props}
>
  {@render children?.()}
</Collapsible.Content>
