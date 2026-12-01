import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  base: '',
  variants: {
    variant: {
      'body-lg': 'text-body-lg',
      'body-md': 'text-body-md',
      'body-sm': 'text-body-sm',
      'label-lg': 'text-label-lg',
      'label-md': 'text-label-md',
      'label-sm': 'text-label-sm',
      caption: 'text-caption',
      'code-md': 'text-code-md font-mono',
      'code-sm': 'text-code-sm font-mono',
    },
    tone: {
      default: 'text-fg',
      muted: 'text-fg-muted',
      subtle: 'text-fg-subtle',
      accent: 'text-accent-fg',
      danger: 'text-danger-fg',
      warning: 'text-warning-fg',
      success: 'text-success-fg',
      info: 'text-info-fg',
    },
  },
  defaultVariants: { variant: 'body-md', tone: 'default' },
})
