import { tv } from 'tailwind-variants/lite'

import { focusRing } from '../recipes'

/**
 * Frame of an application, the height of the viewport: a header, a body
 * with a sidebar and a main area that scroll on their own, and a footer (a
 * player, a tab bar) that stays in view. The sidebar shows from `lg` up; use
 * `Show` for parts that only belong to small screens (a header, tab bar).
 *
 * The sidebar is a container named `sidebar`: once narrowed to icons (below
 * `@xs`), `Label` hides its text visually and `Expanded` hides its content.
 * Each part resolves its own slot, so the parts also work in an Astro page.
 */
export const styles = tv({
  slots: {
    root: 'flex h-dvh flex-col bg-bg-canvas text-fg',
    header: 'shrink-0 border-b border-border bg-surface',
    body: 'flex min-h-0 flex-1',
    // The width is the token, or the size the user resized it to.
    sidebar:
      'group/sidebar @container/sidebar relative hidden w-[var(--app-shell-sidebar-size,var(--ds-app-shell-sidebar-width))] shrink-0 border-e border-border lg:flex',
    sidebarScroll: 'min-h-0 min-w-0 flex-1 overflow-y-auto',
    // A thin hit area astride the border; its line shows on hover and focus.
    resizeHandle: [
      'absolute inset-y-0 -end-2xs z-(--ds-z-raised) w-xs cursor-col-resize touch-none select-none',
      'after:absolute after:inset-y-0 after:start-1/2 after:w-px after:bg-transparent after:transition-control',
      'hover:after:bg-border-strong data-dragging:after:bg-accent-solid',
      focusRing,
    ],
    label: '@max-xs/sidebar:sr-only',
    expanded: 'contents @max-xs/sidebar:hidden',
    main: 'min-w-0 flex-1 overflow-y-auto',
    footer: 'shrink-0',
  },
})
