import { tv } from 'tailwind-variants/lite'

/**
 * Header of a page: a visual next to an eyebrow, a title, metadata and
 * actions. It is a container: the visual moves next to the text once the
 * header is wide enough (`@lg:`), whatever the screen. Each part resolves its
 * own slot, without context, so the parts also work in an Astro page.
 */
export const styles = tv({
  slots: {
    root: '@container',
    layout: 'flex flex-col gap-lg @lg:flex-row @lg:items-end @lg:gap-2xl',
    media: 'w-7xl max-w-full shrink-0 self-center @lg:self-auto',
    content: 'flex min-w-0 flex-col gap-md',
    eyebrow: 'text-overline text-fg-muted',
    title: 'text-display-lg text-balance text-fg',
    meta: 'text-body-sm text-fg-muted',
    actions: 'flex flex-wrap items-center gap-xs',
  },
})
