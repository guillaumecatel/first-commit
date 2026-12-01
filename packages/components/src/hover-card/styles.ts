import { tv } from 'tailwind-variants/lite'

import { arrow, arrowTip, popover } from '../recipes'

export const styles = tv({
  slots: {
    root: '',
    arrow,
    arrowTip,
    content: `${popover} w-max max-w-(--ds-popover-max-width) p-(--ds-popover-padding) text-body-sm`,
    positioner: '',
    trigger:
      'rounded-(--ds-radius-xs) text-accent-fg underline underline-offset-2 outline-none hover:text-accent-solid-hover focus-visible:focus-ring',
  },
  variants: {},
  defaultVariants: {},
})
