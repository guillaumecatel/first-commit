<script
  lang="ts"
  module
>
  import * as Steps from '@first-commit/components/steps'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Steps.Root>

  const steps = [
    { title: 'Account', description: 'Create your account.' },
    { title: 'Plan', description: 'Choose your plan.' },
    { title: 'Payment', description: 'Add a payment method.' },
  ]

  const { Story } = defineMeta({
    title: 'Components/Steps',
    component: Steps.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible multi-step flow with progress indication. Full documentation can be found at https://ark-ui.com/docs/components/steps',
        },
      },
    },
    args: {
      count: steps.length,
      onStepChange: fn(),
      onStepComplete: fn(),
    },
    argTypes: {
      orientation: {
        control: { type: 'radio' },
        options: ['horizontal', 'vertical'],
      },
      linear: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Steps.Root {...args}>
    <Steps.List>
      {#each steps as step, index (step.title)}
        <Steps.Item {index}>
          <Steps.Trigger>
            <Steps.Indicator>{index + 1}</Steps.Indicator>
            <span>{step.title}</span>
          </Steps.Trigger>
          <Steps.Separator />
        </Steps.Item>
      {/each}
    </Steps.List>
    <Steps.Progress aria-label="Steps progress" />
    {#each steps as step, index (step.title)}
      <Steps.Content {index}>{step.description}</Steps.Content>
    {/each}
    <Steps.CompletedContent>All steps are complete.</Steps.CompletedContent>
    <Steps.PrevTrigger>Back</Steps.PrevTrigger>
    <Steps.NextTrigger>Next</Steps.NextTrigger>
  </Steps.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }))

    await expect(args.onStepChange).toHaveBeenCalledWith({ step: 1 })
    await expect(canvas.getByText('Choose your plan.')).toBeVisible()
  }}
/>

<Story
  name="Linear"
  args={{ linear: true }}
/>

<Story
  name="Vertical"
  args={{ orientation: 'vertical' }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Next' }))

    await expect(canvas.getByTestId('step')).toHaveTextContent('2')
  }}
>
  {#snippet template(args)}
    {let step = $state(1)}

    <Steps.Root
      {...args}
      bind:step
    >
      <Steps.List>
        {#each steps as item, index (item.title)}
          <Steps.Item {index}>
            <Steps.Trigger>{item.title}</Steps.Trigger>
          </Steps.Item>
        {/each}
      </Steps.List>
      {#each steps as item, index (item.title)}
        <Steps.Content {index}>{item.description}</Steps.Content>
      {/each}
      <Steps.NextTrigger>Next</Steps.NextTrigger>
    </Steps.Root>
    <output data-testid="step">{step}</output>
  {/snippet}
</Story>
