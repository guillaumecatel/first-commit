import { tv } from 'tailwind-variants/lite'

import { iconTrigger } from '../recipes'

export const styles = tv({
  slots: {
    root: 'relative flex w-full flex-col gap-(--ds-carousel-gap)',
    autoplayIndicator: 'inline-flex items-center [&_svg]:size-icon-sm',
    autoplayTrigger: iconTrigger,
    control: 'flex items-center justify-between gap-(--ds-carousel-gap)',
    indicator: [
      'relative h-(--ds-carousel-indicator-size) w-(--ds-carousel-indicator-size) cursor-pointer rounded-full bg-(--ds-carousel-indicator) text-transparent',
      'outline-none transition-layout target-min focus-visible:focus-ring',
      'data-current:w-(--ds-carousel-indicator-active-width) data-current:bg-(--ds-carousel-indicator-active)',
    ],
    indicatorGroup:
      'flex flex-row items-center justify-center gap-(--ds-carousel-gap)',
    item: 'min-w-0 flex-1 overflow-hidden rounded-(--ds-surface-radius) [&_img]:h-auto [&_img]:w-full [&_img]:object-cover',
    itemGroup:
      'flex min-w-0 flex-1 overflow-hidden scrollbar-none rounded-(--ds-surface-radius)',
    nextTrigger: iconTrigger,
    prevTrigger: iconTrigger,
    progressText: 'text-body-sm text-fg-muted tabular-nums',
  },
  variants: {},
  defaultVariants: {},
})
