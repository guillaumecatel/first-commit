<script lang="ts">
  import { Progress } from '@ark-ui/svelte/progress'
  import { cx } from 'tailwind-variants/utils'

  import { setProgressVariants } from './context'
  import { styles } from './styles'

  interface Props extends Progress.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setProgressVariants({ slots })
</script>

<Progress.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Progress.RootProvider>
