import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  base: 'mx-auto w-full min-w-0',
  variants: {
    /** Widest the content gets; `none` follows the page. */
    width: {
      none: '',
      prose: 'max-w-layout-prose',
      lg: 'max-w-(--ds-breakpoint-lg)',
      xl: 'max-w-(--ds-breakpoint-xl)',
      '2xl': 'max-w-(--ds-breakpoint-2xl)',
    },
    /** Page gutters: the side spacing grows with the screen. */
    gutter: {
      true: 'px-lg md:px-2xl',
      false: '',
    },
  },
  defaultVariants: { width: 'none', gutter: true },
})
