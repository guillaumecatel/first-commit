import { tv } from 'tailwind-variants/lite'

import {
  bareInput,
  input,
  inputAddon,
  label,
  listContent,
  listItem,
  listItemGroupLabel,
  listItemIndicator,
} from '../../recipes'

export const styles = tv({
  slots: {
    root: 'flex w-full flex-col gap-(--ds-field-gap)',
    clearTrigger: inputAddon,
    content: listContent,
    control: '',
    empty: 'px-(--ds-list-item-padding-x) py-sm text-body-sm text-fg-muted',
    input: bareInput,
    item: `${listItem} data-[state=checked]:text-accent-fg`,
    itemGroup: 'flex flex-col',
    itemGroupLabel: listItemGroupLabel,
    itemIndicator: listItemIndicator,
    itemText: 'flex-1 truncate',
    label,
    list: '',
    positioner: '',
    trigger: `${inputAddon} data-[state=open]:rotate-180`,
  },
  variants: {
    size: {
      sm: { control: input({ size: 'sm' }) },
      md: { control: input({ size: 'md' }) },
      lg: { control: input({ size: 'lg' }) },
    },
  },
  defaultVariants: { size: 'md' },
})
