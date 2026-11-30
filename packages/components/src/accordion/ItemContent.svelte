<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'
  import { cx } from 'tailwind-variants/utils'

  import { useAccordionVariants } from './context'

  interface Props extends Accordion.ItemContentProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useAccordionVariants()
</script>

<Accordion.ItemContent
  class={cx(tw.slots.itemContent(), className)}
  {...props}
>
  {@render children?.()}
</Accordion.ItemContent>
