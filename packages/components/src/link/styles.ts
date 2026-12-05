import { tv } from 'tailwind-variants/lite'

import { focusRing } from '../recipes'

export const styles = tv({
  base: [
    'rounded-xs underline-offset-4 transition-control',
    focusRing,
    // The current page (`aria-current="page"`) reads as selected.
    'aria-[current=page]:text-fg',
  ],
  variants: {
    tone: {
      default: 'text-fg',
      muted: 'text-fg-muted hover:text-fg',
      accent: 'text-accent-fg',
    },
    underline: {
      always: 'underline',
      hover: 'no-underline hover:underline',
      none: 'no-underline',
    },
    /**
     * Stretches the link over its closest positioned ancestor: the whole card
     * or row is clickable, with a single link to announce.
     */
    overlay: {
      true: 'after:absolute after:inset-0',
      false: '',
    },
  },
  defaultVariants: { tone: 'default', underline: 'always', overlay: false },
})
