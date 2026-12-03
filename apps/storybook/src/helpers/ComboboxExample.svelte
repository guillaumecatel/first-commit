<script lang="ts">
  import * as Combobox from '@first-commit/components/combobox'
  import * as Portal from '@first-commit/components/portal'
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import XIcon from '@lucide/svelte/icons/x'
  import type { ComponentProps } from 'svelte'

  type Props = Omit<ComponentProps<typeof Combobox.Root>, 'collection'>

  let props: Props = $props()

  const frameworks = ['React', 'Solid', 'Svelte', 'Vue', 'Angular', 'Qwik']

  // useListCollection must run during component initialization, hence this
  // example component instead of an inline story snippet.
  const { collection, filter } = Combobox.useListCollection({
    initialItems: frameworks,
    filter: (itemText, filterText) =>
      itemText.toLowerCase().includes(filterText.toLowerCase()),
  })
</script>

<Combobox.Root
  {...props}
  collection={collection()}
  onInputValueChange={(details) => {
    filter(details.inputValue)
    props.onInputValueChange?.(details)
  }}
>
  <Combobox.Label>Framework</Combobox.Label>
  <Combobox.Control>
    <Combobox.Input placeholder="Search a framework" />
    <Combobox.Trigger><ChevronDownIcon /></Combobox.Trigger>
    <Combobox.ClearTrigger><XIcon /></Combobox.ClearTrigger>
  </Combobox.Control>
  <Portal.Root>
    <Combobox.Positioner>
      <Combobox.Content>
        <Combobox.Empty>No framework found</Combobox.Empty>
        <Combobox.ItemGroup>
          <Combobox.ItemGroupLabel>Frameworks</Combobox.ItemGroupLabel>
          {#each collection().items as item (item)}
            <Combobox.Item {item}>
              <Combobox.ItemText>{item}</Combobox.ItemText>
              <Combobox.ItemIndicator aria-hidden="true"
                ><CheckIcon /></Combobox.ItemIndicator
              >
            </Combobox.Item>
          {/each}
        </Combobox.ItemGroup>
      </Combobox.Content>
    </Combobox.Positioner>
  </Portal.Root>
</Combobox.Root>
