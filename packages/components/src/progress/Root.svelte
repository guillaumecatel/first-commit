<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'
  import { cx } from 'tailwind-variants/utils'

  import { setProgressVariants } from './context'
  import { styles } from './styles'

  interface Props extends Progress.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setProgressVariants({ slots })
</script>

<Progress.Root
  bind:ref
  bind:value
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Progress.Root>
