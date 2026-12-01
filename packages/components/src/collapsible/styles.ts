import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'flex flex-col',
    trigger: 'flex flex-row items-center justify-between',
    indicator: 'inline-flex items-center justify-center',
    content: 'flex flex-col',
  },
  variants: {},
  defaultVariants: {},
})
