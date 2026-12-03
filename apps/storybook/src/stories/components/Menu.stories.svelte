<script
  lang="ts"
  module
>
  import * as Menu from '@first-commit/components/menu'
  import * as Portal from '@first-commit/components/portal'
  import CheckIcon from '@lucide/svelte/icons/check'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import CircleSmallIcon from '@lucide/svelte/icons/circle-small'
  import FilePlusIcon from '@lucide/svelte/icons/file-plus'
  import FolderOpenIcon from '@lucide/svelte/icons/folder-open'
  import Trash2Icon from '@lucide/svelte/icons/trash-2'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Menu.Root>

  const { Story } = defineMeta({
    title: 'Components/Menu',
    component: Menu.Root,
    parameters: {
      docs: {
        description: {
          component:
            'A list of options that appears when a user interacts with a button.',
        },
      },
    },
    args: {
      onOpenChange: fn(),
      onSelect: fn(),
      onHighlightChange: fn(),
    },
    argTypes: {
      closeOnSelect: {
        control: { type: 'boolean' },
      },
      loopFocus: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Menu.Root {...args}>
    <Menu.Trigger>
      Actions
      <Menu.Indicator aria-hidden="true"><ChevronDownIcon /></Menu.Indicator>
    </Menu.Trigger>
    <Portal.Root>
      <Menu.Positioner>
        <Menu.Content>
          <Menu.ItemGroup>
            <Menu.ItemGroupLabel>File</Menu.ItemGroupLabel>
            <Menu.Item value="new"><FilePlusIcon />New file</Menu.Item>
            <Menu.Item value="open"><FolderOpenIcon />Open…</Menu.Item>
            <Menu.Item
              value="delete"
              disabled
            >
              <Trash2Icon />Delete
            </Menu.Item>
          </Menu.ItemGroup>
          <Menu.Separator />
          <Menu.CheckboxItem
            value="wrap"
            checked={false}
          >
            <Menu.ItemIndicator aria-hidden="true"
              ><CheckIcon /></Menu.ItemIndicator
            >
            <Menu.ItemText>Word wrap</Menu.ItemText>
          </Menu.CheckboxItem>
          <Menu.Separator />
          <Menu.RadioItemGroup value="light">
            <Menu.ItemGroupLabel>Theme</Menu.ItemGroupLabel>
            {#each ['light', 'dark'] as theme (theme)}
              <Menu.RadioItem value={theme}>
                <Menu.ItemIndicator aria-hidden="true"
                  ><CircleSmallIcon fill="currentColor" /></Menu.ItemIndicator
                >
                <Menu.ItemText>{theme}</Menu.ItemText>
              </Menu.RadioItem>
            {/each}
          </Menu.RadioItemGroup>
        </Menu.Content>
      </Menu.Positioner>
    </Portal.Root>
  </Menu.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The content is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Actions' }))

    await expect(await body.findByRole('menu')).toBeVisible()
    await userEvent.click(body.getByRole('menuitem', { name: 'New file' }))

    await expect(args.onSelect).toHaveBeenCalledWith(
      expect.objectContaining({ value: 'new' }),
    )
  }}
/>

<Story
  name="Placement"
  args={{ positioning: { placement: 'right-start' } }}
/>

<Story
  name="Keep open on select"
  args={{ closeOnSelect: false }}
/>

<Story name="Nested">
  {#snippet template(args)}
    <Menu.Root {...args}>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Portal.Root>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item value="new">New file</Menu.Item>
            <Menu.Root>
              <Menu.TriggerItem>Share</Menu.TriggerItem>
              <Portal.Root>
                <Menu.Positioner>
                  <Menu.Content>
                    <Menu.Item value="email">Email</Menu.Item>
                    <Menu.Item value="link">Copy link</Menu.Item>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal.Root>
            </Menu.Root>
          </Menu.Content>
        </Menu.Positioner>
      </Portal.Root>
    </Menu.Root>
  {/snippet}
</Story>

<Story name="Context menu">
  {#snippet template(args)}
    <Menu.Root {...args}>
      <Menu.ContextTrigger>Right click here</Menu.ContextTrigger>
      <Portal.Root>
        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item value="copy">Copy</Menu.Item>
            <Menu.Item value="paste">Paste</Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal.Root>
    </Menu.Root>
  {/snippet}
</Story>
