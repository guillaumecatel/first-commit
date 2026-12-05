import { tv } from 'tailwind-variants/lite'

/**
 * Media object: a thumbnail, a title and a description, and actions. Each
 * part resolves its own slot, without context: the parts also work in an
 * Astro page, where each component renders on its own.
 */
export const styles = tv({
  slots: {
    root: 'relative flex min-w-0 items-center gap-sm text-start',
    media: 'flex shrink-0',
    content: 'flex min-w-0 flex-1 flex-col',
    title: 'truncate text-body-sm text-fg',
    description: 'truncate text-caption text-fg-muted',
    // Above an overlay link, so they stay clickable.
    actions: 'relative z-(--ds-z-raised) flex shrink-0 items-center gap-xs',
  },
  variants: {
    /** Highlights on hover: give the title an overlay `Link`. */
    interactive: {
      true: {
        root: 'rounded-sm transition-control hover:bg-neutral-subtle',
      },
      false: {},
    },
    /** The item is the current one (the open page, the playing track). */
    current: {
      true: { root: 'bg-neutral-subtle' },
      false: {},
    },
    padding: {
      none: {},
      sm: { root: 'p-3xs' },
      md: { root: 'p-xs' },
    },
  },
  defaultVariants: { interactive: false, current: false, padding: 'none' },
})
