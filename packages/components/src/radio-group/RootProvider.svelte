<script lang="ts">
  import { RadioGroup } from '@ark-ui/svelte/radio-group'
  import { cx } from 'tailwind-variants/utils'

  import { setRadioGroupVariants } from './context'
  import { styles } from './styles'

  interface Props extends RadioGroup.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setRadioGroupVariants({ slots })
</script>

<RadioGroup.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</RadioGroup.RootProvider>
