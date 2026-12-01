<script
  lang="ts"
  module
>
  import * as Field from '@first-commit/components/field'
  import * as Fieldset from '@first-commit/components/fieldset'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Fieldset.Root>

  const { Story } = defineMeta({
    title: 'Components/Fieldset',
    component: Fieldset.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible fieldset grouping related form fields under a legend. Full documentation can be found at https://ark-ui.com/docs/components/fieldset',
        },
      },
    },
    argTypes: {
      invalid: {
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
  <Fieldset.Root {...args}>
    <Fieldset.Legend>Contact details</Fieldset.Legend>
    <Fieldset.HelperText>How can we reach you?</Fieldset.HelperText>
    <Field.Root>
      <Field.Label>Phone</Field.Label>
      <Field.Input type="tel" />
    </Field.Root>
    <Field.Root>
      <Field.Label>Email</Field.Label>
      <Field.Input type="email" />
    </Field.Root>
    <Fieldset.ErrorText
      >Provide at least one contact method.</Fieldset.ErrorText
    >
  </Fieldset.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(
      canvas.getByRole('group', { name: 'Contact details' }),
    ).toHaveAccessibleDescription('How can we reach you?')
  }}
/>

<Story
  name="Invalid"
  args={{ invalid: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('textbox', { name: 'Email' })).toBeDisabled()
  }}
/>
