<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'
  import { cx } from 'tailwind-variants/utils'

  import { useAccordionVariants } from './context'

  interface Props extends Accordion.ItemTriggerProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useAccordionVariants()
</script>

<Accordion.ItemTrigger
  class={cx(tw.slots.itemTrigger(), className)}
  {...props}
>
  {@render children?.()}
</Accordion.ItemTrigger>
