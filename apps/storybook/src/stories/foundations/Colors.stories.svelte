<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/addon-svelte-csf'

  import TokenTable from '../../docs/TokenTable.svelte'
  import {
    byPrefix,
    contrast,
    formatValue,
    type Token,
    themeKey,
    tokensFor,
  } from '../../docs/tokens'

  const { Story } = defineMeta({
    title: 'Foundations/Colors',
    parameters: {
      docs: {
        description: {
          component:
            'Semantic colors of the current theme and brand (use the toolbar to switch). Components only use these tokens; the primitive palette below is their source. The contrast column is measured against `color.bg.canvas`: 4.5:1 is required for text, 3:1 for UI elements (WCAG 2.2 AA).',
        },
      },
    },
    tags: ['autodocs'],
  })

  const GROUPS = [
    ['Backgrounds', 'color.bg.'],
    ['Surfaces', 'color.surface.'],
    ['Text', 'color.fg.'],
    ['Borders', 'color.border.'],
    ['Controls', 'color.control.'],
    ['Accent', 'color.accent.'],
    ['Neutral', 'color.neutral.'],
    ['Danger', 'color.danger.'],
    ['Warning', 'color.warning.'],
    ['Success', 'color.success.'],
    ['Info', 'color.info.'],
  ] as const
</script>

{#snippet swatch(token: Token)}
  <span
    aria-hidden="true"
    class="block h-xl w-3xl rounded-sm border border-border"
    style:background-color={`var(--ds-${token.id.replaceAll('.', '-')})`}
  ></span>
{/snippet}

<Story name="Semantic">
  {#snippet template(_args, context)}
    {@const tokens = tokensFor(context.globals)}
    {@const canvas = tokens.find((t) => t.id === 'color.bg.canvas')}
    {#snippet ratio(token: Token)}
      {#if canvas}
        {@const value = contrast(token, canvas)}
        <span class="text-code-sm text-fg">{value.toFixed(2)}:1</span>
        <span class="block text-caption text-fg-muted">
          {value >= 4.5
            ? 'Text AA'
            : value >= 3
              ? 'UI / large text AA'
              : 'Decorative only'}
        </span>
      {/if}
    {/snippet}
    <div class="flex flex-col gap-2xl">
      {#each GROUPS as [caption, prefix] (prefix)}
        <TokenTable
          {caption}
          tokens={byPrefix(tokens, prefix)}
          preview={swatch}
          utility={(t) => `bg-${themeKey(t.id, 'color.')}`}
          value={formatValue}
          extra={{
            header: 'Contrast on canvas',
            cell: ratio,
          }}
        />
      {/each}
      <TokenTable
        caption="Focus and overlays"
        tokens={tokens.filter((t) =>
          ['color.focus-ring', 'color.backdrop'].includes(t.id),
        )}
        preview={swatch}
        value={formatValue}
      />
    </div>
  {/snippet}
</Story>

<Story name="Palette">
  {#snippet template(_args, context)}
    {@const tokens = byPrefix(tokensFor(context.globals), 'palette.')}
    {@const ramps = [...new Set(tokens.map((t) => t.id.split('.')[1]))].filter(
      (r) => !['white', 'black'].includes(r),
    )}
    <div class="flex flex-col gap-lg">
      {#each ramps as ramp (ramp)}
        <section
          class="flex flex-col gap-xs"
          aria-labelledby={`ramp-${ramp}`}
        >
          <h3
            id={`ramp-${ramp}`}
            class="text-heading-xs text-fg"
          >
            palette.{ramp}
          </h3>
          <ul class="grid grid-cols-11 gap-2xs">
            {#each byPrefix(tokens, `palette.${ramp}.`) as token (token.id)}
              <li class="flex flex-col gap-3xs">
                {@render swatch(token)}
                <span class="text-code-sm text-fg"
                  >{token.id.split('.')[2]}</span
                >
                <span class="text-caption text-fg-muted"
                  >{formatValue(token)}</span
                >
              </li>
            {/each}
          </ul>
        </section>
      {/each}
    </div>
  {/snippet}
</Story>
