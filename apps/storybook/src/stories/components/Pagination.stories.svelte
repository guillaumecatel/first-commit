<script
  lang="ts"
  module
>
  import * as Pagination from '@first-commit/components/pagination'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Pagination.Root>

  const { Story } = defineMeta({
    title: 'Components/Pagination',
    component: Pagination.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible pagination for navigating between pages of data. Full documentation can be found at https://ark-ui.com/docs/components/pagination',
        },
      },
    },
    args: {
      count: 100,
      pageSize: 10,
      onPageChange: fn(),
      onPageSizeChange: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <Pagination.Root {...args}>
    <Pagination.FirstTrigger>&laquo;</Pagination.FirstTrigger>
    <Pagination.PrevTrigger>&lsaquo;</Pagination.PrevTrigger>
    <Pagination.Context>
      {#snippet render(pagination)}
        {#each pagination().pages as page, index (index)}
          {#if page.type === 'page'}
            <Pagination.Item {...page}>{page.value}</Pagination.Item>
          {:else}
            <Pagination.Ellipsis {index}>&#8230;</Pagination.Ellipsis>
          {/if}
        {/each}
      {/snippet}
    </Pagination.Context>
    <Pagination.NextTrigger>&rsaquo;</Pagination.NextTrigger>
    <Pagination.LastTrigger>&raquo;</Pagination.LastTrigger>
  </Pagination.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'next page' }))

    await expect(args.onPageChange).toHaveBeenCalledWith(
      expect.objectContaining({ page: 2 }),
    )
    await expect(
      canvas.getByRole('button', { name: 'page 2' }),
    ).toHaveAttribute('aria-current', 'page')
  }}
/>

<Story
  name="Many pages"
  args={{ count: 500, defaultPage: 10 }}
/>

<Story
  name="Sibling count"
  args={{ count: 500, defaultPage: 10, siblingCount: 2 }}
/>

<Story
  name="Controlled"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'page 3' }))

    await expect(canvas.getByTestId('page')).toHaveTextContent('3')
  }}
>
  {#snippet template(args)}
    {let page = $state(1)}

    <Pagination.Root
      {...args}
      bind:page
    >
      <Pagination.PrevTrigger>&lsaquo;</Pagination.PrevTrigger>
      <Pagination.Context>
        {#snippet render(pagination)}
          {#each pagination().pages as item, index (index)}
            {#if item.type === 'page'}
              <Pagination.Item {...item}>{item.value}</Pagination.Item>
            {:else}
              <Pagination.Ellipsis {index}>&#8230;</Pagination.Ellipsis>
            {/if}
          {/each}
        {/snippet}
      </Pagination.Context>
      <Pagination.NextTrigger>&rsaquo;</Pagination.NextTrigger>
    </Pagination.Root>
    <output data-testid="page">{page}</output>
  {/snippet}
</Story>
