<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { type InputVariants, input } from '../../recipes'
  import { groupStyles } from './styles'

  /**
   * The box of a field holding an `Input.Control` and its `Addon`s (a
   * search icon, a clear button), in their order: the box draws the border
   * and the focus ring. A click in the box focuses the input. Its parts need
   * no context, so they compose in Astro pages too.
   */
  interface Props
    extends HTMLAttributes<HTMLDivElement>,
      Omit<InputVariants, 'height'> {
    ref?: HTMLDivElement | null
  }

  let {
    ref = $bindable(null),
    size = 'md',
    variant,
    children,
    class: className,
    onclick,
    ...props
  }: Props = $props()
</script>

<!-- biome-ignore lint/a11y/noStaticElementInteractions lint/a11y/useKeyWithClickEvents: a click beside the input focuses it; the keyboard reaches the input itself. -->
<div
  data-component="Input.Group"
  bind:this={ref}
  class={cx(groupStyles().group(), input({ size, variant }), className)}
  onclick={(event) => {
    onclick?.(event)
    if (event.defaultPrevented || event.target !== event.currentTarget) return
    event.currentTarget.querySelector('input')?.focus()
  }}
  {...props}
>
  {@render children?.()}
</div>
