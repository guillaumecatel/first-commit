<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/addon-svelte-csf'

  import TokenTable from '../../docs/TokenTable.svelte'
  import {
    byPrefix,
    formatValue,
    type Token,
    tokensFor,
  } from '../../docs/tokens'

  const { Story } = defineMeta({
    title: 'Foundations/Radius & elevation',
    parameters: {
      docs: {
        description: {
          component:
            'Corner radii come from the brand; shadows and z-index layers from the theme and foundations. Components use them through component tokens (`--ds-popover-shadow`, `--ds-control-radius`…).',
        },
      },
    },
    tags: ['autodocs'],
  })

  const v = (token: Token) => `var(--ds-${token.id.replaceAll('.', '-')})`
</script>

{#snippet radius(token: Token)}
  <span
    aria-hidden="true"
    class="block size-2xl border-(length:--ds-border-width-md) border-accent-solid bg-accent-subtle"
    style:border-radius={v(token)}
  ></span>
{/snippet}

{#snippet shadow(token: Token)}
  <span
    aria-hidden="true"
    class="block h-2xl w-4xl rounded-md bg-surface-raised"
    style:box-shadow={v(token)}
  ></span>
{/snippet}

<Story name="Tokens">
  {#snippet template(_args, context)}
    {@const tokens = tokensFor(context.globals)}
    <div class="flex flex-col gap-2xl">
      <TokenTable
        caption="Radius"
        tokens={[
          ...byPrefix(tokens, 'radius.'),
          ...tokens.filter(
            (t) => t.id === 'control.radius' || t.id === 'surface.radius',
          ),
        ]}
        preview={radius}
        utility={(t) =>
          t.id.startsWith('radius.')
            ? `rounded-${t.id.split('.')[1]}`
            : undefined}
        value={formatValue}
      />
      <TokenTable
        caption="Shadows"
        tokens={byPrefix(tokens, 'shadow.')}
        preview={shadow}
        utility={(t) => `shadow-${t.id.split('.')[1]}`}
        value={() => 'composite'}
      />
      <TokenTable
        caption="Layers (z-index)"
        tokens={byPrefix(tokens, 'z.')}
        utility={(t) => `z-(--ds-${t.id.replace('.', '-')})`}
        value={formatValue}
      />
      <TokenTable
        caption="Borders and focus"
        tokens={[
          ...byPrefix(tokens, 'border-width.'),
          ...byPrefix(tokens, 'focus-ring.'),
        ]}
        value={formatValue}
      />
    </div>
  {/snippet}
</Story>
