<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'
  import { cx } from 'tailwind-variants/utils'

  import { setTagsInputVariants } from './context'
  import { styles } from './styles'

  interface Props extends TagsInput.RootProviderProps {}

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setTagsInputVariants({ slots })
</script>

<TagsInput.RootProvider
  bind:ref
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</TagsInput.RootProvider>
