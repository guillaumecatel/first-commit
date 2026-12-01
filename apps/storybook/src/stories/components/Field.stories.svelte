<script
  lang="ts"
  module
>
  import * as Field from '@first-commit/components/field'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Field.Root>

  const { Story } = defineMeta({
    title: 'Components/Field',
    component: Field.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible form field that wires a label, a control, a helper text and an error text together. Full documentation can be found at https://ark-ui.com/docs/components/field',
        },
      },
    },
    argTypes: {
      required: {
        control: { type: 'boolean' },
      },
      invalid: {
        control: { type: 'boolean' },
      },
      disabled: {
        control: { type: 'boolean' },
      },
      readOnly: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Field.Root {...args}>
    <Field.Label>
      Email
      <Field.RequiredIndicator />
    </Field.Label>
    <Field.Input type="email" />
    <Field.HelperText>We will never share your email.</Field.HelperText>
    <Field.ErrorText>Enter a valid email address.</Field.ErrorText>
  </Field.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })

    await expect(input).toHaveAccessibleDescription(
      'We will never share your email.',
    )
  }}
/>

<Story
  name="Required"
  args={{ required: true }}
/>

<Story
  name="Invalid"
  args={{ invalid: true }}
  play={async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Email' })

    await expect(input).toHaveAttribute('aria-invalid', 'true')
    await expect(canvas.getByText('Enter a valid email address.')).toBeVisible()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story name="Textarea">
  {#snippet template(args)}
    <Field.Root {...args}>
      <Field.Label>Message</Field.Label>
      <Field.Textarea />
      <Field.HelperText>Up to 500 characters.</Field.HelperText>
    </Field.Root>
  {/snippet}
</Story>

<Story name="Select">
  {#snippet template(args)}
    <Field.Root {...args}>
      <Field.Label>Country</Field.Label>
      <Field.Select>
        <option value="fr">France</option>
        <option value="de">Germany</option>
      </Field.Select>
    </Field.Root>
  {/snippet}
</Story>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByRole('textbox', { name: 'Email' }),
      'a@b.c',
    )

    await expect(canvas.getByTestId('value')).toHaveTextContent('a@b.c')
  }}
>
  {#snippet template(args)}
    {let value = $state('')}

    <Field.Root {...args}>
      <Field.Label>Email</Field.Label>
      <Field.Input
        type="email"
        bind:value
      />
    </Field.Root>
    <output data-testid="value">{value}</output>
  {/snippet}
</Story>
