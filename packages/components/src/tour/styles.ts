import { tv } from 'tailwind-variants/lite'

import {
  arrow,
  arrowTip,
  backdrop,
  button,
  closeTrigger,
  popover,
  surfaceDescription,
  surfaceTitle,
} from '../recipes'

export const styles = tv({
  slots: {
    root: '',
    actionTrigger: button({ variant: 'outline', tone: 'neutral', size: 'sm' }),
    arrow,
    arrowTip,
    backdrop,
    closeTrigger,
    content: `${popover} relative w-(--ds-popover-max-width) max-w-[calc(100vw-var(--ds-space-xl))] gap-xs p-(--ds-popover-padding) data-[type=dialog]:z-(--ds-z-modal)`,
    control:
      'mt-xs flex items-center justify-end gap-xs [&>*]:flex [&>*]:gap-xs',
    description: surfaceDescription,
    positioner: 'z-(--ds-z-modal)',
    progressText: 'text-caption text-fg-subtle',
    spotlight:
      'z-(--ds-z-overlay) rounded-(--ds-surface-radius) outline-(length:--ds-focus-ring-width) outline-focus-ring',
    title: `${surfaceTitle} pe-3xl`,
  },
  variants: {},
  defaultVariants: {},
})
