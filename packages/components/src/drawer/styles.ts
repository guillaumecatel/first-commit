import { tv } from 'tailwind-variants/lite'

import {
  backdrop,
  closeTrigger,
  surfaceDescription,
  surfaceTitle,
  trigger,
} from '../recipes'

export const styles = tv({
  slots: {
    root: '',
    backdrop,
    closeTrigger,
    content: [
      'relative flex w-full flex-col gap-(--ds-dialog-gap) overflow-auto bg-surface-overlay p-(--ds-dialog-padding) pt-xl text-fg shadow-(--ds-dialog-shadow) outline-none',
      'data-[state=open]:animate-slide-in data-[state=closed]:animate-slide-out',
      // Bottom sheet (default swipe direction).
      'max-h-[85dvh] max-w-(--ds-dialog-width-lg) rounded-t-(--ds-dialog-radius) [--slide-from:0_100%]',
      'data-[swipe-direction=up]:rounded-t-none data-[swipe-direction=up]:rounded-b-(--ds-dialog-radius) data-[swipe-direction=up]:[--slide-from:0_-100%]',
      'data-[swipe-direction=right]:h-full data-[swipe-direction=right]:max-h-none data-[swipe-direction=right]:max-w-(--ds-dialog-drawer-width) data-[swipe-direction=right]:rounded-none data-[swipe-direction=right]:[--slide-from:100%_0]',
      'data-[swipe-direction=left]:h-full data-[swipe-direction=left]:max-h-none data-[swipe-direction=left]:max-w-(--ds-dialog-drawer-width) data-[swipe-direction=left]:rounded-none data-[swipe-direction=left]:[--slide-from:-100%_0]',
    ],
    description: surfaceDescription,
    grabber:
      'absolute inset-x-0 top-0 flex h-xl cursor-grab touch-none items-center justify-center active:cursor-grabbing',
    grabberIndicator: 'h-2xs w-3xl rounded-full bg-border-strong',
    indent: 'transition-layout',
    indentBackground: 'bg-bg-subtle',
    positioner: [
      'fixed inset-0 z-(--ds-z-modal) flex items-end justify-center',
      'has-data-[swipe-direction=up]:items-start has-data-[swipe-direction=right]:justify-end has-data-[swipe-direction=left]:justify-start has-data-[swipe-direction=right]:items-stretch has-data-[swipe-direction=left]:items-stretch',
    ],
    swipeArea: 'fixed',
    title: `${surfaceTitle} pe-3xl`,
    trigger,
  },
  variants: {},
  defaultVariants: {},
})
