<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import type { VariantProps } from 'tailwind-variants/lite'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  type Size = NonNullable<VariantProps<typeof styles>['size']>

  interface Props extends HTMLAttributes<HTMLHeadingElement> {
    ref?: HTMLHeadingElement | null
    /** Heading level, for the document outline. */
    level?: 1 | 2 | 3 | 4 | 5 | 6
    /** Visual size, independent from the level. Defaults to the level's size. */
    size?: Size
  }

  const SIZE_BY_LEVEL: Record<number, Size> = {
    1: 'xl',
    2: 'lg',
    3: 'md',
    4: 'sm',
    5: 'xs',
    6: 'xs',
  }

  let {
    ref = $bindable(null),
    level = 2,
    size,
    children,
    class: className,
    ...props
  }: Props = $props()
</script>

<svelte:element
  this={`h${level}`}
  bind:this={ref}
  class={cx(styles({ size: size ?? SIZE_BY_LEVEL[level] }), className)}
  {...props}
>
  {@render children?.()}
</svelte:element>
