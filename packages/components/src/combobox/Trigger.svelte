<script lang="ts">
  import { Combobox } from '@ark-ui/svelte/combobox'
  import { cx } from 'tailwind-variants/utils'

  import { useComboboxVariants } from './context'

  interface Props extends Combobox.TriggerProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const tw = useComboboxVariants()
</script>

<Combobox.Trigger
  bind:ref
  class={cx(tw.slots.trigger(), className)}
  {...props}
>
  {@render children?.()}
</Combobox.Trigger>
