import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'flex flex-col',
    content: 'flex flex-col',
    indicator: [
      'start-0 w-(--ds-toc-indicator-thickness) rounded-full bg-(--ds-toc-indicator)',
      'h-(--height) top-(--top) transition-layout',
    ],
    item: 'flex [--toc-depth:calc(var(--depth,1)-1)]',
    link: [
      'block w-full rounded-(--ds-radius-xs) py-(--ds-toc-padding-y) ps-[calc(var(--ds-toc-indent)*(var(--toc-depth)+1))]',
      'text-body-sm text-fg-muted no-underline outline-none transition-control hover:text-fg focus-visible:focus-ring',
      'data-active:text-accent-fg data-active:font-medium',
    ],
    list: 'relative flex flex-col border-s border-border',
    nav: 'relative flex flex-col gap-sm',
    title: 'text-label-sm text-fg-muted uppercase tracking-wide',
  },
  variants: {},
  defaultVariants: {},
})
