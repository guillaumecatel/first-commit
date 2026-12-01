import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  base: 'font-display text-fg text-balance',
  variants: {
    size: {
      display: 'text-display',
      '2xl': 'text-heading-2xl',
      xl: 'text-heading-xl',
      lg: 'text-heading-lg',
      md: 'text-heading-md',
      sm: 'text-heading-sm',
      xs: 'text-heading-xs',
    },
  },
  defaultVariants: { size: 'lg' },
})
