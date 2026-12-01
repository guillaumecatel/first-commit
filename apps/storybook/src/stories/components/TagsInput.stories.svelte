<script
  lang="ts"
  module
>
  import * as TagsInput from '@first-commit/components/tags-input'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof TagsInput.Root>

  const { Story } = defineMeta({
    title: 'Components/TagsInput',
    component: TagsInput.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible input for entering a list of tags. Full documentation can be found at https://ark-ui.com/docs/components/tags-input',
        },
      },
    },
    args: {
      onValueChange: fn(),
      onInputValueChange: fn(),
    },
    argTypes: {
      editable: {
        control: { type: 'boolean' },
      },
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <TagsInput.Root {...args}>
    <TagsInput.Context>
      {#snippet render(tagsInput)}
        <TagsInput.Label>Frameworks</TagsInput.Label>
        <TagsInput.Control>
          {#each tagsInput().value as value, index (value)}
            <TagsInput.Item
              {index}
              {value}
            >
              <TagsInput.ItemPreview>
                <TagsInput.ItemText>{value}</TagsInput.ItemText>
                <TagsInput.ItemDeleteTrigger
                  >&#10005;</TagsInput.ItemDeleteTrigger
                >
              </TagsInput.ItemPreview>
              <TagsInput.ItemInput />
            </TagsInput.Item>
          {/each}
          <TagsInput.Input placeholder="Add a framework" />
          <TagsInput.ClearTrigger>Clear</TagsInput.ClearTrigger>
        </TagsInput.Control>
        <TagsInput.HiddenInput />
      {/snippet}
    </TagsInput.Context>
  </TagsInput.Root>
{/snippet}

<Story
  name="Default"
  args={{ defaultValue: ['Svelte'] }}
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByPlaceholderText('Add a framework'),
      'Vue{Enter}',
    )

    await expect(canvas.getByText('Vue')).toBeVisible()
    await expect(args.onValueChange).toHaveBeenCalledWith({
      value: ['Svelte', 'Vue'],
    })
  }}
/>

<Story
  name="Max tags"
  args={{ defaultValue: ['Svelte', 'Vue'], max: 3 }}
/>

<Story
  name="Editable tags"
  args={{ defaultValue: ['Svelte'], editable: true }}
/>

<Story
  name="Disabled"
  args={{ defaultValue: ['Svelte'], disabled: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByPlaceholderText('Add a framework'),
      'Solid{Enter}',
    )

    await expect(canvas.getByTestId('value')).toHaveTextContent('React, Solid')
  }}
>
  {#snippet template(args)}
    {let value = $state(['React'])}

    <TagsInput.Root
      {...args}
      bind:value
    >
      <TagsInput.Label>Frameworks</TagsInput.Label>
      <TagsInput.Control>
        {#each value as tag, index (tag)}
          <TagsInput.Item
            {index}
            value={tag}
          >
            <TagsInput.ItemPreview>
              <TagsInput.ItemText>{tag}</TagsInput.ItemText>
            </TagsInput.ItemPreview>
          </TagsInput.Item>
        {/each}
        <TagsInput.Input placeholder="Add a framework" />
      </TagsInput.Control>
    </TagsInput.Root>
    <output data-testid="value">{value.join(', ')}</output>
  {/snippet}
</Story>
