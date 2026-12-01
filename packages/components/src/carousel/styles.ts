import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'relative flex flex-col w-full',
    autoplayIndicator: '',
    autoplayTrigger: '',
    control: 'flex items-center justify-between',
    indicator: '',
    indicatorGroup: 'flex flex-row items-center',
    item: 'flex-1 min-w-0',
    itemGroup: 'flex flex-1 min-w-0 scrollbar-none overflow-hidden',
    nextTrigger: 'inline-flex items-center justify-center',
    prevTrigger: 'inline-flex items-center justify-center',
    progressText: '',
  },
  variants: {},
  defaultVariants: {},
})
