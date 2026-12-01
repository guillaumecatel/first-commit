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
    title: 'Foundations/Motion',
    parameters: {
      docs: {
        description: {
          component:
            'Durations are set to 0 when the user prefers reduced motion (`prefers-reduced-motion`, or `data-motion="reduced"`: try the Motion menu of the toolbar). Hover a row to play its sample.',
        },
      },
    },
    tags: ['autodocs'],
  })

  const v = (token: Token) => `var(--ds-${token.id.replaceAll('.', '-')})`
</script>

{#snippet duration(token: Token)}
  <span
    aria-hidden="true"
    class="group block h-sm w-4xl rounded-full bg-control-track"
  >
    <span
      class="block size-sm rounded-full bg-accent-solid transition-[translate] ease-standard group-hover:translate-x-[calc(var(--ds-space-4xl)-var(--ds-space-sm))]"
      style:transition-duration={v(token)}
    ></span>
  </span>
{/snippet}

{#snippet easing(token: Token)}
  <span
    aria-hidden="true"
    class="group block h-sm w-4xl rounded-full bg-control-track"
  >
    <span
      class="block size-sm rounded-full bg-accent-solid transition-[translate] duration-(--ds-duration-slow) group-hover:translate-x-[calc(var(--ds-space-4xl)-var(--ds-space-sm))]"
      style:transition-timing-function={v(token)}
    ></span>
  </span>
{/snippet}

<Story name="Tokens">
  {#snippet template(_args, context)}
    {@const tokens = tokensFor(context.globals)}
    <div class="flex flex-col gap-2xl">
      <TokenTable
        caption="Durations"
        tokens={byPrefix(tokens, 'duration.')}
        preview={duration}
        utility={(t) => `duration-(--ds-${t.id.replace('.', '-')})`}
        value={formatValue}
      />
      <TokenTable
        caption="Easings"
        tokens={byPrefix(tokens, 'easing.')}
        preview={easing}
        utility={(t) => `ease-${t.id.split('.')[1]}`}
        value={formatValue}
      />
    </div>
  {/snippet}
</Story>
