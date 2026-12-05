import { tv } from 'tailwind-variants/lite'

/**
 * Data table. Each part resolves its own slot, without context, so the parts
 * also work in an Astro page.
 */
export const styles = tv({
  slots: {
    root: 'w-full border-collapse text-body-sm text-fg',
    caption: 'pb-sm text-start text-caption text-fg-muted',
    header: '',
    body: '',
    // Positioned, so an overlay `Link` in a cell covers the whole row.
    row: 'relative border-b border-border',
    headerCell: 'p-sm text-overline text-fg-muted',
    cell: 'p-sm',
  },
  variants: {
    /** The caption names the table for assistive technologies only. */
    captionHidden: {
      true: { caption: 'sr-only' },
      false: {},
    },
    /**
     * Highlights on hover: give a cell an overlay `Link`, or handle the
     * row's click (keep a button in it for the keyboard).
     */
    interactive: {
      true: {
        row: 'cursor-pointer transition-control hover:bg-neutral-subtle',
      },
      false: {},
    },
    /** The row is the current one (the open page, the playing track). */
    current: {
      true: { row: 'bg-neutral-subtle' },
      false: {},
    },
    align: {
      start: { headerCell: 'text-start', cell: 'text-start' },
      center: { headerCell: 'text-center', cell: 'text-center' },
      end: { headerCell: 'text-end', cell: 'text-end' },
    },
    /** Digits of equal width, so numbers line up in the column. */
    numeric: {
      true: { cell: 'tabular-nums' },
      false: {},
    },
    /** The column shows from this breakpoint up. */
    hideBelow: {
      none: {},
      sm: { headerCell: 'hidden sm:table-cell', cell: 'hidden sm:table-cell' },
      md: { headerCell: 'hidden md:table-cell', cell: 'hidden md:table-cell' },
      lg: { headerCell: 'hidden lg:table-cell', cell: 'hidden lg:table-cell' },
      xl: { headerCell: 'hidden xl:table-cell', cell: 'hidden xl:table-cell' },
      '2xl': {
        headerCell: 'hidden 2xl:table-cell',
        cell: 'hidden 2xl:table-cell',
      },
    },
  },
  defaultVariants: {
    captionHidden: false,
    interactive: false,
    current: false,
    align: 'start',
    numeric: false,
    hideBelow: 'none',
  },
})
