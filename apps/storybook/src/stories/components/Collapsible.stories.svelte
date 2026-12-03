<script
  lang="ts"
  module
>
  import * as Collapsible from '@first-commit/components/collapsible'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, waitFor } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Collapsible.Root>

  const { Story } = defineMeta({
    title: 'Components/Collapsible',
    component: Collapsible.Root,
    parameters: {
      docs: {
        description: {
          component:
            'An interactive component that can be expanded or collapsed.',
        },
      },
    },
    args: {
      onOpenChange: fn(),
      onExitComplete: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet content()}
  <Collapsible.Trigger>
    <span>Toggle details</span>
    <Collapsible.Context>
      {#snippet render(collapsible)}
        <Collapsible.Indicator>
          {collapsible().open ? '−' : '+'}
        </Collapsible.Indicator>
      {/snippet}
    </Collapsible.Context>
  </Collapsible.Trigger>
  <Collapsible.Content>
    <div class="flex w-layout-sm max-w-full flex-col gap-xs">
      <p>
        Orbitale reconciles your bank feeds every night and flags the
        transactions it cannot match.
      </p>
      <p>
        Invoices above your approval threshold wait for a reviewer before they
        are paid, and every decision is kept in the audit trail.
      </p>
      <p>
        Exports follow your chart of accounts, so month-end closing takes
        minutes instead of days.
      </p>
    </div>
  </Collapsible.Content>
{/snippet}

{#snippet template(args: Args)}
  <Collapsible.Root {...args}>{@render content()}</Collapsible.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    // The indicator is hidden from assistive technologies, so the trigger
    // name is its label alone.
    const trigger = canvas.getByRole('button', { name: 'Toggle details' })

    await userEvent.click(trigger)

    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await expect(args.onOpenChange).toHaveBeenCalledWith({ open: true })
    // The indicator must be phrasing content inside the trigger <button>.
    await expect(
      trigger.querySelector('[data-part="indicator"]')?.tagName,
    ).toBe('SPAN')
  }}
/>

<Story
  name="Default open"
  args={{ defaultOpen: true }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Collapsed height"
  args={{ collapsedHeight: '64px' }}
  play={async ({ canvas, canvasElement, userEvent }) => {
    const content = canvasElement.querySelector<HTMLElement>(
      '[data-part="content"]',
    )

    // Closed, the content stays visible but is cut to the collapsed height.
    await expect(content).toBeVisible()
    await expect(content?.getBoundingClientRect().height).toBe(64)

    await userEvent.click(
      canvas.getByRole('button', { name: 'Toggle details' }),
    )

    await waitFor(() =>
      expect(content?.getBoundingClientRect().height).toBeGreaterThan(64),
    )
  }}
/>

<Story
  name="Collapsed width"
  args={{ collapsedWidth: '120px' }}
>
  {#snippet template(args)}
    <Collapsible.Root {...args}>
      <Collapsible.Trigger>Toggle tags</Collapsible.Trigger>
      <Collapsible.Content>
        <ul class="flex w-max gap-xs">
          {#each [
            'Finance',
            'Approvals',
            'Bank feeds',
            'Reports',
            'Audit',
          ] as tag (tag)}
            <li
              class="rounded-full border border-border px-sm py-3xs text-label-sm text-fg"
            >
              {tag}
            </li>
          {/each}
        </ul>
      </Collapsible.Content>
    </Collapsible.Root>
  {/snippet}
</Story>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Toggle details' }),
    )

    await expect(canvas.getByTestId('open')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let open = $state(false)}

    <Collapsible.Root
      {...args}
      bind:open
    >
      {@render content()}
    </Collapsible.Root>
    <output data-testid="open">{String(open)}</output>
  {/snippet}
</Story>
