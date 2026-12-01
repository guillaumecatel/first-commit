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
    title: 'Foundations/Spacing & sizes',
    parameters: {
      docs: {
        description: {
          component:
            'T-shirt scales for spacing (`p-md`, `gap-sm`), fixed sizes (`size-icon-md`) and the density-dependent control and surface dimensions. Switch the density in the toolbar: control heights and insets follow, the spacing scale does not.',
        },
      },
    },
    tags: ['autodocs'],
  })

  const bar = (token: Token) => `var(--ds-${token.id.replaceAll('.', '-')})`
</script>

{#snippet preview(token: Token)}
  <span
    aria-hidden="true"
    class="block h-sm rounded-xs bg-accent-solid"
    style:width={bar(token)}
  ></span>
{/snippet}

<Story name="Scales">
  {#snippet template(_args, context)}
    {@const tokens = tokensFor(context.globals)}
    <div class="flex flex-col gap-2xl">
      <TokenTable
        caption="Spacing"
        tokens={byPrefix(tokens, 'space.')}
        {preview}
        utility={(t) =>
          t.id === 'space.none' ? 'p-0' : `p-${t.id.split('.')[1]}`}
        value={formatValue}
      />
      <TokenTable
        caption="Sizes"
        tokens={byPrefix(tokens, 'size.')}
        {preview}
        utility={(t) =>
          `size-${t.id.replace('size.', '').replaceAll('.', '-')}`}
        value={formatValue}
      />
      <TokenTable
        caption="Controls (density)"
        tokens={byPrefix(tokens, 'control.').filter(
          (t) => t.$type === 'dimension',
        )}
        {preview}
        value={formatValue}
      />
      <TokenTable
        caption="Surface insets (density)"
        tokens={byPrefix(tokens, 'inset.')}
        {preview}
        utility={(t) => `p-${t.id.replace('.', '-')}`}
        value={formatValue}
      />
      <TokenTable
        caption="Layout widths"
        tokens={byPrefix(tokens, 'layout-width.')}
        utility={(t) => `max-w-layout-${t.id.split('.')[1]}`}
        value={formatValue}
      />
      <TokenTable
        caption="Breakpoints"
        tokens={byPrefix(tokens, 'breakpoint.')}
        utility={(t) => `${t.id.split('.')[1]}:`}
        value={formatValue}
      />
    </div>
  {/snippet}
</Story>
