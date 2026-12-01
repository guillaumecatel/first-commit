import { tv } from 'tailwind-variants/lite'

import { button } from '../recipes'

export const styles = tv({
  slots: {
    root: 'flex flex-col gap-xs',
    trigger: `${button({ variant: 'ghost', tone: 'neutral' })} self-start`,
    indicator:
      'inline-flex items-center justify-center text-fg-muted transition-layout data-[state=open]:rotate-180',
    content: [
      'flex flex-col overflow-hidden text-body-md text-fg-muted',
      'data-[state=open]:animate-collapse-down data-[state=closed]:animate-collapse-up',
    ],
  },
  variants: {},
  defaultVariants: {},
})
