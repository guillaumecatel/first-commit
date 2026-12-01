<script lang="ts">
  import { Field } from '@ark-ui/svelte/field'
  import { cx } from 'tailwind-variants/utils'

  import { setFieldVariants } from './context'
  import { styles } from './styles'

  interface Props extends Field.RootProviderProps {}

  let { children, class: className, ...props }: Props = $props()

  const slots = styles()

  setFieldVariants({ slots })
</script>

<Field.RootProvider
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</Field.RootProvider>
