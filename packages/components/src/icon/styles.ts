import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  base: 'inline-flex shrink-0 items-center justify-center [&>svg]:size-full',
  variants: {
    size: {
      xs: 'size-icon-xs',
      sm: 'size-icon-sm',
      md: 'size-icon-md',
      lg: 'size-icon-lg',
      xl: 'size-icon-xl',
    },
  },
  defaultVariants: { size: 'md' },
})
