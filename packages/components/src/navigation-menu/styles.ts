import { tv } from 'tailwind-variants/lite'

import { listItem, popover } from '../recipes'

export const styles = tv({
  slots: {
    root: 'relative flex',
    arrow: '',
    content:
      'flex min-w-layout-xs flex-col gap-3xs p-(--ds-popover-list-padding)',
    indicator: [
      'bottom-0 h-(--ds-navigation-menu-indicator-thickness) w-(--trigger-width) translate-x-(--trigger-x) rounded-full bg-(--ds-navigation-menu-indicator)',
      'transition-layout data-[state=closed]:opacity-0',
    ],
    item: 'relative',
    itemIndicator:
      'inline-flex items-center text-fg-muted transition-layout data-[state=open]:rotate-180 [&_svg]:size-icon-sm',
    link: [
      `${listItem} no-underline`,
      'data-current:text-accent-fg',
      'in-[[data-part=list]]:h-(--ds-navigation-menu-height) in-[[data-part=list]]:px-(--ds-navigation-menu-padding-x) in-[[data-part=list]]:text-label-md',
    ],
    list: 'relative flex items-center gap-3xs',
    trigger: [
      'inline-flex h-(--ds-navigation-menu-height) cursor-pointer items-center gap-2xs rounded-(--ds-navigation-menu-radius) px-(--ds-navigation-menu-padding-x)',
      'text-label-md text-fg outline-none transition-control hover:bg-neutral-subtle focus-visible:focus-ring data-[state=open]:bg-neutral-subtle',
    ],
    viewport: `${popover} relative h-(--viewport-height) w-(--viewport-width) overflow-hidden`,
    viewportPositioner: 'absolute top-full start-0 z-(--ds-z-dropdown) pt-2xs',
  },
  variants: {},
  defaultVariants: {},
})
