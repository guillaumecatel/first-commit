<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'
  import { cx } from 'tailwind-variants/utils'

  import { useAccordionVariants } from './context'

  interface Props extends Accordion.ItemIndicatorProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useAccordionVariants()
</script>

<Accordion.ItemIndicator
  class={cx(tw.slots.itemIndicator(), className)}
  {...props}
>
  {@render children?.()}
</Accordion.ItemIndicator>
