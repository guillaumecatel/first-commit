import { tv } from 'tailwind-variants/lite'

export const styles = tv({
  slots: {
    root: 'flex w-full',
    item: 'flex border-border [overflow-anchor:none]',
    itemContent: [
      'overflow-hidden text-body-md text-fg-muted',
      'data-[state=open]:animate-collapse-down data-[state=closed]:animate-collapse-up',
    ],
    itemTrigger: [
      'flex cursor-pointer items-center justify-between gap-(--ds-accordion-gap) py-(--ds-accordion-padding-y) px-(--ds-accordion-padding-x)',
      'text-start text-label-lg text-fg outline-none transition-control hover:text-accent-fg focus-visible:focus-ring',
      'disabled:cursor-not-allowed disabled:text-fg-disabled',
    ],
    itemIndicator:
      'inline-flex shrink-0 items-center justify-center text-fg-muted transition-layout data-[state=open]:rotate-180 [&_svg]:size-icon-sm',
  },
  variants: {
    orientation: {
      vertical: {
        root: 'flex-col',
        item: 'flex-col border-b',
        itemTrigger: 'w-full flex-row',
      },
      horizontal: {
        root: 'flex-row',
        item: 'flex-row border-e',
        itemTrigger: 'h-full flex-row [writing-mode:sideways-lr]',
      },
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
})
