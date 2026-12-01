<script
  lang="ts"
  module
>
  import * as Toc from '@first-commit/components/toc'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Toc.Root>

  const sections = [
    { value: 'introduction', title: 'Introduction', depth: 2 },
    { value: 'installation', title: 'Installation', depth: 2 },
    { value: 'usage', title: 'Usage', depth: 2 },
  ]

  const { Story } = defineMeta({
    title: 'Components/Toc',
    component: Toc.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Table of contents highlighting the section currently in view. Full documentation can be found at https://ark-ui.com/docs/components/toc',
        },
      },
    },
    args: {
      items: sections.map(({ value, depth }) => ({ value, depth })),
      onActiveChange: fn(),
    },
    render: template,
    tags: ['autodocs'],
  })
</script>
{#snippet template(args: Args)}
  <div style="display: flex; gap: 2rem;">
    <Toc.Root {...args}>
      <Toc.Nav>
        <Toc.Title>On this page</Toc.Title>
        <Toc.List>
          {#each sections as section (section.value)}
            <Toc.Item item={{ value: section.value, depth: section.depth }}>
              <Toc.Link href="#{section.value}">{section.title}</Toc.Link>
            </Toc.Item>
          {/each}
        </Toc.List>
        <Toc.Indicator />
      </Toc.Nav>
    </Toc.Root>
    <article>
      {#each sections as section (section.value)}
        <h2 id={section.value}>{section.title}</h2>
        <p>Content of the {section.title.toLowerCase()} section.</p>
      {/each}
    </article>
  </div>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas }) => {
    await expect(canvas.getByRole('navigation')).toBeVisible()
    await expect(
      canvas.getByRole('link', { name: 'Installation' }),
    ).toHaveAttribute('href', '#installation')
  }}
/>
