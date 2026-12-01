<script
  lang="ts"
  module
>
  import * as DatePicker from '@first-commit/components/date-picker'
  import * as Portal from '@first-commit/components/portal'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn, waitFor, within } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof DatePicker.Root>

  const { Story } = defineMeta({
    title: 'Components/DatePicker',
    component: DatePicker.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible date picker component. Full documentation can be found at https://ark-ui.com/docs/components/date-picker',
        },
      },
    },
    args: {
      onOpenChange: fn(),
      onValueChange: fn(),
      onViewChange: fn(),
      onExitComplete: fn(),
    },
    argTypes: {
      selectionMode: {
        control: { type: 'radio' },
        options: ['single', 'multiple', 'range'],
      },
      disabled: {
        control: { type: 'boolean' },
      },
    },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet viewControl()}
  <DatePicker.ViewControl>
    <DatePicker.PrevTrigger>&#8592;</DatePicker.PrevTrigger>
    <DatePicker.ViewTrigger>
      <DatePicker.RangeText />
    </DatePicker.ViewTrigger>
    <DatePicker.NextTrigger>&#8594;</DatePicker.NextTrigger>
  </DatePicker.ViewControl>
{/snippet}

{#snippet calendar()}
  <Portal.Root>
    <DatePicker.Positioner>
      <DatePicker.Content>
        <DatePicker.View view="day">
          <DatePicker.Context>
            {#snippet render(datePicker)}
              {@render viewControl()}
              <DatePicker.Table>
                <DatePicker.TableHead>
                  <DatePicker.TableRow>
                    {#each datePicker().weekDays as weekDay (weekDay.long)}
                      <DatePicker.TableHeader>
                        {weekDay.short}
                      </DatePicker.TableHeader>
                    {/each}
                  </DatePicker.TableRow>
                </DatePicker.TableHead>
                <DatePicker.TableBody>
                  {#each datePicker().weeks as week}
                    <DatePicker.TableRow>
                      {#each week as day}
                        <DatePicker.TableCell value={day}>
                          <DatePicker.TableCellTrigger>
                            {day.day}
                          </DatePicker.TableCellTrigger>
                        </DatePicker.TableCell>
                      {/each}
                    </DatePicker.TableRow>
                  {/each}
                </DatePicker.TableBody>
              </DatePicker.Table>
            {/snippet}
          </DatePicker.Context>
        </DatePicker.View>
        <DatePicker.View view="month">
          <DatePicker.Context>
            {#snippet render(datePicker)}
              {@render viewControl()}
              <DatePicker.Table>
                <DatePicker.TableBody>
                  {#each datePicker().getMonthsGrid({
                    columns: 4,
                    format: 'short',
                  }) as months}
                    <DatePicker.TableRow>
                      {#each months as month (month.value)}
                        <DatePicker.TableCell value={month.value}>
                          <DatePicker.TableCellTrigger>
                            {month.label}
                          </DatePicker.TableCellTrigger>
                        </DatePicker.TableCell>
                      {/each}
                    </DatePicker.TableRow>
                  {/each}
                </DatePicker.TableBody>
              </DatePicker.Table>
            {/snippet}
          </DatePicker.Context>
        </DatePicker.View>
        <DatePicker.View view="year">
          <DatePicker.Context>
            {#snippet render(datePicker)}
              {@render viewControl()}
              <DatePicker.Table>
                <DatePicker.TableBody>
                  {#each datePicker().getYearsGrid({ columns: 4 }) as years}
                    <DatePicker.TableRow>
                      {#each years as year (year.value)}
                        <DatePicker.TableCell value={year.value}>
                          <DatePicker.TableCellTrigger>
                            {year.label}
                          </DatePicker.TableCellTrigger>
                        </DatePicker.TableCell>
                      {/each}
                    </DatePicker.TableRow>
                  {/each}
                </DatePicker.TableBody>
              </DatePicker.Table>
            {/snippet}
          </DatePicker.Context>
        </DatePicker.View>
      </DatePicker.Content>
    </DatePicker.Positioner>
  </Portal.Root>
{/snippet}

{#snippet template(args: Args)}
  <DatePicker.Root {...args}>
    <DatePicker.Label>Date</DatePicker.Label>
    <DatePicker.Control>
      {#if args.selectionMode === 'range'}
        <DatePicker.Input index={0} />
        <DatePicker.Input index={1} />
      {:else}
        <DatePicker.Input />
      {/if}
      <DatePicker.Trigger>📅</DatePicker.Trigger>
      <DatePicker.ClearTrigger>&#10005;</DatePicker.ClearTrigger>
    </DatePicker.Control>
    {@render calendar()}
  </DatePicker.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, canvasElement, userEvent }) => {
    // The calendar is rendered in a portal, outside the story canvas.
    const body = within(canvasElement.ownerDocument.body)

    await userEvent.click(canvas.getByRole('button', { name: 'Open calendar' }))
    await expect(args.onOpenChange).toHaveBeenCalledWith(
      expect.objectContaining({ open: true }),
    )

    const rangeText = canvasElement.ownerDocument.querySelector(
      '[data-part="range-text"]',
    )
    const currentMonth = rangeText?.textContent

    await userEvent.click(
      body.getByRole('button', { name: 'Switch to next month' }),
    )
    await waitFor(() => expect(rangeText?.textContent).not.toBe(currentMonth))
  }}
/>

<Story
  name="Range"
  args={{ selectionMode: 'range' }}
/>

<Story
  name="Multiple"
  args={{ selectionMode: 'multiple' }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open calendar' }))

    await expect(canvas.getByTestId('open')).toHaveTextContent('true')
  }}
>
  {#snippet template(args)}
    {let open = $state(false)}

    <DatePicker.Root
      {...args}
      bind:open
    >
      <DatePicker.Label>Date</DatePicker.Label>
      <DatePicker.Control>
        <DatePicker.Input />
        <DatePicker.Trigger>📅</DatePicker.Trigger>
      </DatePicker.Control>
      {@render calendar()}
    </DatePicker.Root>
    <output data-testid="open">{String(open)}</output>
  {/snippet}
</Story>
