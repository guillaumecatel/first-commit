<script lang="ts">
  import { PasswordInput } from '@ark-ui/svelte/password-input'
  import { cx } from 'tailwind-variants/utils'

  import { setPasswordInputVariants } from './context'
  import { styles } from './styles'

  interface Props extends PasswordInput.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setPasswordInputVariants({ slots })
</script>

<PasswordInput.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</PasswordInput.RootProvider>
