<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect } from 'storybook/test'

  import TokenTable from '../../docs/TokenTable.svelte'
  import { formatValue, tokensFor } from '../../docs/tokens'

  const { Story } = defineMeta({
    title: 'Foundations/Component tokens',
    parameters: {
      docs: {
        description: {
          component:
            'Component tokens alias a semantic token by default (`button.height.md → control.height.md`). Override one to restyle a single component family without touching the others. "Used by" lists the style files reading each family, found by scanning the component sources.',
        },
      },
    },
    tags: ['autodocs'],
  })

  // Sources of the component styles, scanned for `--ds-<family>-` references.
  const sources = import.meta.glob<string>(
    '../../../../../packages/components/src/*/{styles,index}.ts',
    { query: '?raw', import: 'default', eager: true },
  )

  const files = Object.entries(sources).map(([path, source]) => ({
    name: path.split('/').at(-2) ?? path,
    source,
  }))

  /** Families of component tokens: first segment of the IDs of the `components` set. */
  const FAMILIES = [
    'accordion',
    'avatar',
    'badge',
    'button',
    'card',
    'carousel',
    'checkbox',
    'date-picker',
    'dialog',
    'field',
    'file-upload',
    'image-cropper',
    'input',
    'list-item',
    'marquee',
    'navigation-menu',
    'pagination',
    'popover',
    'progress',
    'qr-code',
    'radio',
    'rating-group',
    'segment-group',
    'separator',
    'slider',
    'spinner',
    'splitter',
    'steps',
    'switch',
    'tabs',
    'tags-input',
    'timer',
    'toast',
    'toc',
    'toggle',
    'tooltip',
    'tree-view',
  ]

  const usedBy = (family: string) =>
    files
      .filter((file) => file.source.includes(`--ds-${family}-`))
      .map((file) => file.name)
      .sort()
</script>

<Story
  name="All families"
  play={async () => {
    // Every family is consumed by at least one style file: a family nobody
    // reads is dead weight in the token set.
    for (const family of FAMILIES) {
      await expect(usedBy(family), `--ds-${family}-*`).not.toHaveLength(0)
    }
  }}
>
  {#snippet template(_args, context)}
    {@const tokens = tokensFor(context.globals)}
    <div class="flex flex-col gap-2xl">
      {#each FAMILIES as family (family)}
        <section
          class="flex flex-col gap-xs"
          aria-labelledby={`family-${family}`}
        >
          <h3
            id={`family-${family}`}
            class="text-heading-sm text-fg"
          >
            {family}
          </h3>
          <p class="text-body-sm text-fg-muted">
            Used by:
            {#each usedBy(family) as name, i (name)}
              {i ? ', ' : ''}<code class="text-code-sm text-fg">{name}</code>
            {/each}
          </p>
          <TokenTable
            caption={`${family} tokens`}
            tokens={tokens.filter((t) => t.id.startsWith(`${family}.`))}
            value={formatValue}
          />
        </section>
      {/each}
    </div>
  {/snippet}
</Story>
