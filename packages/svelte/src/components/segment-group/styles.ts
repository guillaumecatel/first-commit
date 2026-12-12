import { tv } from 'tailwind-variants/lite'

import { label } from '../../recipes'

export const styles = tv({
  slots: {
    root: [
      'relative isolate inline-flex w-fit items-center rounded-(--ds-segment-group-radius) bg-(--ds-segment-group-bg) p-(--ds-segment-group-padding)',
      'data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch',
    ],
    indicator: [
      '-z-(--ds-z-raised) rounded-[calc(var(--ds-segment-group-radius)-var(--ds-segment-group-padding))] bg-(--ds-segment-group-indicator) shadow-xs inset-ring inset-ring-(--ds-segment-group-indicator-border)',
      'w-(--width) h-(--height) top-(--top) left-(--left) [--transition-duration:var(--ds-duration-normal)] [--transition-timing-function:var(--ds-easing-standard)]',
    ],
    item: [
      'relative inline-flex flex-1 cursor-pointer select-none items-center justify-center whitespace-nowrap rounded-[calc(var(--ds-segment-group-radius)-var(--ds-segment-group-padding))]',
      'text-fg-muted transition-control hover:text-fg',
      'has-focus-visible:focus-ring',
      'data-[state=checked]:text-fg',
      'data-disabled:cursor-not-allowed data-disabled:text-fg-disabled',
    ],
    itemControl: '',
    itemHiddenInput: '',
    itemText: '',
    label: `${label} sr-only`,
  },
  variants: {
    size: {
      sm: {
        item: 'h-[calc(var(--ds-segment-group-height-sm)-var(--ds-segment-group-padding)*2)] px-(--ds-segment-group-padding-x-sm) text-action-sm',
      },
      md: {
        item: 'h-[calc(var(--ds-segment-group-height-md)-var(--ds-segment-group-padding)*2)] px-(--ds-segment-group-padding-x-md) text-action-md',
      },
      lg: {
        item: 'h-[calc(var(--ds-segment-group-height-lg)-var(--ds-segment-group-padding)*2)] px-(--ds-segment-group-padding-x-lg) text-action-lg',
      },
    },
  },
  defaultVariants: { size: 'md' },
})
