import { tv } from 'tailwind-variants/lite'

import { labelBase } from '../recipes'

export const styles = tv({
  slots: {
    root: 'group/checkbox inline-flex cursor-pointer items-center align-middle gap-(--ds-checkbox-gap) data-disabled:cursor-not-allowed',
    control: [
      'relative inline-flex shrink-0 items-center justify-center rounded-(--ds-checkbox-radius) border border-control-border bg-control-bg text-transparent',
      'transition-control target-min',
      'hover:border-control-border-hover',
      'data-focus-visible:focus-ring',
      'data-[state=checked]:border-transparent data-[state=checked]:bg-(--ds-checkbox-bg-checked) data-[state=checked]:text-(--ds-checkbox-fg-checked)',
      'data-[state=indeterminate]:border-transparent data-[state=indeterminate]:bg-(--ds-checkbox-bg-checked) data-[state=indeterminate]:text-(--ds-checkbox-fg-checked)',
      'data-invalid:border-danger-solid',
      'data-disabled:border-control-border data-disabled:bg-control-bg-disabled data-disabled:text-fg-disabled',
    ],
    group: 'flex flex-col gap-sm',
    indicator:
      'inline-flex items-center justify-center leading-none [&_svg]:size-full',
    label: labelBase,
    hiddenInput: '',
  },
  variants: {
    size: {
      sm: {
        control: 'size-(--ds-checkbox-size-sm) text-label-sm',
        label: 'text-label-sm',
      },
      md: {
        control: 'size-(--ds-checkbox-size-md) text-label-sm',
        label: 'text-label-md',
      },
      lg: {
        control: 'size-(--ds-checkbox-size-lg) text-label-md',
        label: 'text-label-lg',
      },
    },
  },
  defaultVariants: { size: 'md' },
})
