<script
  lang="ts"
  module
>
  import * as Input from '@first-commit/components/input'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  import { m } from '../../translations/messages.js'

  type Args = ComponentProps<typeof Input.Root>

  const { Story } = defineMeta({
    title: 'Components/Input',
    component: Input.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Native `<input>` styled with the `input` recipe, shared by every field of the components (select, combobox, number, password, date, tags inputs…). Use `Field` for a label, helper and error text.',
        },
      },
    },
    args: { size: 'md', placeholder: 'name@company.com', disabled: false },
    argTypes: {
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
      // Native attributes of <input>, not documented by the docgen.
      placeholder: {
        control: 'text',
        description:
          'Hint shown while the input is empty. Not a replacement for a label.',
        table: { category: 'HTML attributes', type: { summary: 'string' } },
      },
      disabled: {
        control: 'boolean',
        description: 'Prevents the user from interacting with the input.',
        table: {
          category: 'HTML attributes',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <div class="flex max-w-layout-sm flex-col gap-2xs">
    <label
      for="input-email"
      class="text-label-md text-fg"
      >{m.common_email()}</label
    >
    <Input.Root
      id="input-email"
      type="email"
      {...args}
    />
  </div>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: m.common_email() })
    await userEvent.type(input, 'ada@example.com')
    await expect(input).toHaveValue('ada@example.com')
  }}
/>

<Story
  name="Invalid"
  args={{ 'aria-invalid': true }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toBeInvalid()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story name="Sizes">
  {#snippet template(args)}
    <div class="flex max-w-layout-sm flex-col gap-sm">
      {#each ['sm', 'md', 'lg'] as const as size (size)}
        <Input.Root
          {...args}
          {size}
          aria-label={m.common_size({ size })}
          placeholder={m.common_size({ size })}
        />
      {/each}
    </div>
  {/snippet}
</Story>
