<script lang="ts">
  import { Accordion } from '@ark-ui/svelte/accordion'
  import { cx } from 'tailwind-variants/utils'

  import { useAccordionVariants } from './context'

  interface Props extends Accordion.ItemProps {}

  let { children, class: className, ...props }: Props = $props()

  const tw = useAccordionVariants()
</script>

<Accordion.Item
  class={cx(tw.slots.item(), className)}
  {...props}
>
  {@render children?.()}
</Accordion.Item>
