<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements'
  import { cx } from 'tailwind-variants/utils'

  import { styles } from './styles'

  /**
   * Side column, from `lg` up; it scrolls on its own. Name it with
   * `aria-label`. `resizable` adds a handle to resize it with the pointer or
   * the keyboard (an Astro page hydrates it in an island); below `minSize`
   * it narrows to icons (`collapsedSize`), where `Label` and `Expanded` adapt.
   */
  interface Props extends HTMLAttributes<HTMLElement> {
    ref?: HTMLElement | null
    resizable?: boolean
    /** Width in rem. Without it, the `app-shell.sidebar-width` token. */
    size?: number
    /** Narrowest expanded width, in rem: below it, the sidebar collapses. */
    minSize?: number
    /** Widest width, in rem. */
    maxSize?: number
    /** Width narrowed to icons, in rem. */
    collapsedSize?: number
    /** Accessible name of the resize handle (“Resize the sidebar”). */
    resizeLabel?: string
  }

  let {
    ref = $bindable(null),
    resizable = false,
    size = $bindable(),
    minSize = 16,
    maxSize = 32,
    collapsedSize = 5.5,
    resizeLabel,
    children,
    class: className,
    style,
    ...props
  }: Props = $props()

  const slots = styles()

  let dragging = $state(false)
  /** Width before the last collapse, restored by Enter. */
  let expandedSize: number | undefined
  /** Width of the token, measured once mounted, for `aria-valuenow`. */
  let tokenSize = $state<number>()

  $effect(() => {
    if (ref && size === undefined) tokenSize = currentSize()
  })

  /** The rendered width, in rem: the token until the user resizes. */
  function currentSize(): number {
    if (size !== undefined) return size
    if (!ref) return minSize
    const rem = Number.parseFloat(
      getComputedStyle(document.documentElement).fontSize,
    )
    return ref.getBoundingClientRect().width / rem
  }

  /** Sets a width; below `minSize`, it snaps to collapsed or to `minSize`. */
  function resize(next: number) {
    const current = currentSize()
    if (current > collapsedSize) expandedSize = current
    let value = Math.min(next, maxSize)
    if (value < minSize) {
      value = value < (minSize + collapsedSize) / 2 ? collapsedSize : minSize
    }
    size = Math.round(value * 4) / 4
  }

  function toggleCollapsed() {
    const current = currentSize()
    if (current > collapsedSize) {
      expandedSize = current
      size = collapsedSize
    } else {
      size = expandedSize ?? Math.max(minSize, collapsedSize)
    }
  }

  const rtl = () => !!ref && getComputedStyle(ref).direction === 'rtl'

  function onpointerdown(event: PointerEvent) {
    if (event.button !== 0 || !ref) return
    // Without it, Chromium may start a native drag and cancel the pointer.
    event.preventDefault()
    const handle = event.currentTarget as HTMLElement
    handle.focus()
    handle.setPointerCapture(event.pointerId)
    dragging = true
  }

  function onpointermove(event: PointerEvent) {
    if (!dragging || !ref) return
    const box = ref.getBoundingClientRect()
    const width = rtl() ? box.right - event.clientX : event.clientX - box.left
    const rem = Number.parseFloat(
      getComputedStyle(document.documentElement).fontSize,
    )
    resize(width / rem)
  }

  function onpointerup() {
    dragging = false
  }

  function onkeydown(event: KeyboardEvent) {
    const step = event.shiftKey ? 4 : 1
    const grow = rtl() ? 'ArrowLeft' : 'ArrowRight'
    const shrink = rtl() ? 'ArrowRight' : 'ArrowLeft'
    const actions: Record<string, () => void> = {
      // From icons, growing expands to the narrowest expanded width.
      [grow]: () => {
        const current = currentSize()
        resize(current <= collapsedSize ? minSize : current + step)
      },
      [shrink]: () => resize(currentSize() - step),
      Home: () => resize(collapsedSize),
      End: () => resize(maxSize),
      Enter: toggleCollapsed,
    }
    const action = actions[event.key]
    if (!action) return
    event.preventDefault()
    action()
  }

  const sizeStyle = $derived(
    size === undefined ? undefined : `--app-shell-sidebar-size: ${size}rem`,
  )
</script>

<aside
  bind:this={ref}
  class={cx(slots.sidebar(), className)}
  style={[sizeStyle, style].filter(Boolean).join('; ') || undefined}
  {...props}
>
  <div class={slots.sidebarScroll()}>
    {@render children?.()}
  </div>
  {#if resizable}
    <!-- A window splitter (WAI-ARIA APG): a focusable separator is a widget,
         its value is the width in rem. -->
    <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
    <!-- biome-ignore lint/a11y/useSemanticElements: an <hr> cannot take focus nor a value. -->
    <div
      role="separator"
      tabindex="0"
      aria-label={resizeLabel}
      aria-orientation="vertical"
      aria-valuenow={Math.round(size ?? tokenSize ?? minSize)}
      aria-valuemin={collapsedSize}
      aria-valuemax={maxSize}
      data-dragging={dragging ? '' : undefined}
      class={slots.resizeHandle()}
      {onpointerdown}
      {onpointermove}
      {onpointerup}
      onpointercancel={onpointerup}
      ondblclick={toggleCollapsed}
      {onkeydown}
    ></div>
  {/if}
</aside>
