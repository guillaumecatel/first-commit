<script
  lang="ts"
  module
>
  import * as Button from '@first-commit/components/button'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Button.Root>

  const VARIANTS = ['solid', 'outline', 'subtle', 'ghost'] as const
  const TONES = ['accent', 'neutral', 'danger'] as const

  const { Story } = defineMeta({
    title: 'Components/Button',
    component: Button.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Native `<button>` styled with the `button` recipe, shared by every action trigger of the components. Sizes follow the density; colors follow the tone.',
        },
      },
    },
    args: {
      onclick: fn(),
      variant: 'solid',
      tone: 'accent',
      size: 'md',
      disabled: false,
    },
    argTypes: {
      variant: { control: 'inline-radio', options: VARIANTS },
      tone: { control: 'inline-radio', options: TONES },
      size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
      // Native attributes of <button>, not documented by the docgen.
      disabled: {
        control: 'boolean',
        description: 'Prevents the user from interacting with the button.',
        table: {
          category: 'HTML attributes',
          type: { summary: 'boolean' },
          defaultValue: { summary: 'false' },
        },
      },
      onclick: {
        description: 'Called when the button is clicked.',
        table: {
          category: 'Events',
          type: { summary: 'MouseEventHandler<HTMLButtonElement>' },
        },
      },
    },
    render: template,
    tags: ['autodocs', 'visual'],
  })
</script>

{#snippet template(args: Args)}
  <Button.Root {...args}>Save changes</Button.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }))
    await expect(args.onclick).toHaveBeenCalledOnce()
  }}
/>

<Story
  name="Disabled"
  args={{ disabled: true }}
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toBeDisabled()
  }}
/>

<Story
  name="Keyboard focus"
  play={async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button')).toHaveFocus()
  }}
/>

<Story name="Variants and tones">
  {#snippet template(args)}
    <div class="flex flex-col gap-md">
      {#each TONES as tone (tone)}
        <div class="flex flex-wrap items-center gap-sm">
          {#each VARIANTS as variant (variant)}
            <Button.Root
              {...args}
              {variant}
              {tone}
            >
              {variant} {tone}
            </Button.Root>
          {/each}
        </div>
      {/each}
    </div>
  {/snippet}
</Story>

<Story name="Sizes">
  {#snippet template(args)}
    <div class="flex flex-wrap items-center gap-sm">
      {#each ['sm', 'md', 'lg'] as const as size (size)}
        <Button.Root
          {...args}
          {size}
          >Size {size}</Button.Root
        >
      {/each}
      <Button.Root
        {...args}
        iconOnly
        aria-label="Add item"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </Button.Root>
    </div>
  {/snippet}
</Story>
