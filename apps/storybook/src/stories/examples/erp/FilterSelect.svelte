<script lang="ts">
  import * as Portal from '@first-commit/components/portal'
  import * as Select from '@first-commit/components/select'

  import Glyph from './Glyph.svelte'

  interface Props {
    label: string
    items: { value: string; label: string }[]
    value: string[]
    placeholder: string
    size?: 'sm' | 'md' | 'lg'
    class?: string
  }

  let {
    label,
    items,
    value = $bindable(),
    placeholder,
    size = 'sm',
    class: className,
  }: Props = $props()

  const collection = $derived(Select.createListCollection({ items }))
</script>

<Select.Root
  {collection}
  {size}
  bind:value
  class={className}
>
  <Select.Label>{label}</Select.Label>
  <Select.Control>
    <Select.Trigger>
      <Select.ValueText {placeholder} />
      <Select.Indicator>
        <Glyph
          name="chevron"
          size="sm"
        />
      </Select.Indicator>
    </Select.Trigger>
  </Select.Control>
  <Portal.Root>
    <Select.Positioner>
      <Select.Content>
        {#each collection.items as item (item.value)}
          <Select.Item {item}>
            <Select.ItemText>{item.label}</Select.ItemText>
            <Select.ItemIndicator aria-hidden="true">✓</Select.ItemIndicator>
          </Select.Item>
        {/each}
      </Select.Content>
    </Select.Positioner>
  </Portal.Root>
  <Select.HiddenSelect />
</Select.Root>
