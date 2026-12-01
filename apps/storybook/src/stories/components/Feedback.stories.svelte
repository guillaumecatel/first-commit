<script
  lang="ts"
  module
>
  import * as Icon from '@first-commit/components/icon'
  import * as Separator from '@first-commit/components/separator'
  import * as Spinner from '@first-commit/components/spinner'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'

  const { Story } = defineMeta({
    title: 'Components/Icon, Spinner & Separator',
    parameters: {
      docs: {
        description: {
          component:
            '`Icon` sizes an SVG with the `size.icon.*` tokens and is decorative unless it has a `label`. `Spinner` is announced as a status. `Separator` is a themed divider.',
        },
      },
    },
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet star()}
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path
      d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"
    />
  </svg>
{/snippet}

<Story
  name="Icon"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'Favorite' })).toBeVisible()
  }}
>
  {#snippet template()}
    <div class="flex items-end gap-md text-accent-fg">
      {#each ['xs', 'sm', 'md', 'lg', 'xl'] as const as size (size)}
        <Icon.Root {size}>{@render star()}</Icon.Root>
      {/each}
      <Icon.Root
        size="xl"
        label="Favorite"
        >{@render star()}</Icon.Root
      >
    </div>
  {/snippet}
</Story>

<Story
  name="Spinner"
  play={async ({ canvas }) => {
    await expect(canvas.getAllByRole('status')[0]).toHaveTextContent('Loading')
  }}
>
  {#snippet template()}
    <div class="flex items-center gap-md">
      {#each ['sm', 'md', 'lg'] as const as size (size)}
        <Spinner.Root {size} />
      {/each}
    </div>
  {/snippet}
</Story>

<Story
  name="Separator"
  play={async ({ canvas }) => {
    await expect(canvas.getAllByRole('separator')).toHaveLength(2)
  }}
>
  {#snippet template()}
    <div class="flex max-w-layout-sm flex-col gap-sm text-body-md text-fg">
      <p>Above</p>
      <Separator.Root />
      <div class="flex h-xl items-center gap-sm">
        <span>Left</span>
        <Separator.Root orientation="vertical" />
        <span>Right</span>
      </div>
    </div>
  {/snippet}
</Story>
