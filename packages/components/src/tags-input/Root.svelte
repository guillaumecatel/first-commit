<script lang="ts">
  import { TagsInput } from '@ark-ui/svelte/tags-input'
  import { cx } from 'tailwind-variants/utils'

  import { setTagsInputVariants } from './context'
  import { styles } from './styles'

  interface Props extends TagsInput.RootProps {}

  let {
    ref = $bindable(null),
    value = $bindable(),
    inputValue = $bindable(),
    children,
    class: className,
    ...props
  }: Props = $props()

  const slots = styles()

  setTagsInputVariants({ slots })
</script>

<TagsInput.Root
  bind:ref
  bind:value
  bind:inputValue
  class={cx(slots.root(), className)}
  {...props}
>
  {@render children?.()}
</TagsInput.Root>
