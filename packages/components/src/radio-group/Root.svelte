<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'
  import { cx } from 'tailwind-variants/utils'

  import { setRadioGroupVariants } from './context'
  import { styles } from './styles'

  interface Props extends RadioGroup.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setRadioGroupVariants({ slots })
</script>

<RadioGroup.Root
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</RadioGroup.Root>
