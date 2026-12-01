import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'flex',
    item: 'flex overflow-anchor-none',
    itemContent: '',
    itemTrigger: 'flex flex-row items-center justify-between',
    itemIndicator: 'inline-flex items-center justify-center',
  },
  variants: {
    orientation: {
      vertical: {
        root: 'flex-col',
        item: 'flex-col',
        itemTrigger: 'block h-full ',
      },
      horizontal: {
        root: 'flex-row',
        item: 'flex-row',
        itemTrigger: 'flex flex-row h-full [writing-mode:sideways-lr]',
      },
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
})
