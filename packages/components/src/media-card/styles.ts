import { tv } from 'tailwind-variants/lite'

/**
 * A large visual (a cover, a poster) above a title and a description, with an
 * optional action over the visual. Each part resolves its own slot, without
 * context, so the parts also work in an Astro page.
 */
export const styles = tv({
  slots: {
    root: 'relative flex min-w-0 flex-col gap-xs',
    media: 'relative',
    // Over the media, above an overlay link, so it stays clickable.
    action: 'absolute end-sm bottom-sm z-(--ds-z-raised)',
    content: 'flex min-w-0 flex-col',
    title: 'truncate text-body-sm text-fg',
    description: 'truncate text-caption text-fg-muted',
  },
})
