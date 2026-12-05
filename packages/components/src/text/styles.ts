import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  base: '',
  variants: {
    variant: {
      'body-lg': 'text-body-lg',
      'body-md': 'text-body-md',
      'body-sm': 'text-body-sm',
      'action-lg': 'text-action-lg',
      'action-md': 'text-action-md',
      'action-sm': 'text-action-sm',
      'label-lg': 'text-label-lg',
      'label-md': 'text-label-md',
      'label-sm': 'text-label-sm',
      caption: 'text-caption',
      'code-md': 'text-code-md',
      'code-sm': 'text-code-sm',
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
