import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'inline-grid place-items-center',
    indicator:
      '[grid-area:1/1] transition-control data-[state=closed]:opacity-0',
  },
  variants: {},
  defaultVariants: {},
})
