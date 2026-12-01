<script
  lang="ts"
  module
>
  import { defineMeta } from '@storybook/addon-svelte-csf'

  import { byPrefix, formatValue, tokensFor } from '../../docs/tokens'

  const { Story } = defineMeta({
    title: 'Foundations/Typography',
    parameters: {
      docs: {
        description: {
          component:
            'Text styles (`typography.*`) are composite tokens: family, size, weight, line height and letter spacing. Components use the matching `text-<style>` utility and never raw font sizes. Font families come from the brand.',
        },
      },
    },
    tags: ['autodocs'],
  })

  interface Typography {
    fontFamily: string[]
    fontSize: { value: number; unit: string }
    fontWeight: number
    lineHeight: number
  }
</script>

<Story name="Text styles">
  {#snippet template(_args, context)}
    {@const styles = byPrefix(tokensFor(context.globals), 'typography.')}
    <ul class="flex flex-col divide-y divide-border">
      {#each styles as token (token.id)}
        {@const value = token.$value as Typography}
        {@const name = token.id.replace('typography.', '').replaceAll('.', '-')}
        <li class="grid gap-xs py-md md:grid-cols-[16rem_1fr]">
          <div class="flex flex-col gap-3xs">
            <code class="text-code-sm text-accent-fg">text-{name}</code>
            <span class="text-caption text-fg-muted">
              {value.fontSize.value * 16}px · {value.fontWeight} ·
              {value.lineHeight}
              · {value.fontFamily[0]}
            </span>
            {#if token.$description}
              <span class="text-caption text-fg-muted"
                >{token.$description}</span
              >
            {/if}
          </div>
          <p
            class="text-fg"
            style:font={`var(--ds-${token.id.replaceAll('.', '-')})`}
            style:letter-spacing={`var(--ds-${token.id.replaceAll('.', '-')}-letter-spacing)`}
          >
            The quick brown fox jumps over the lazy dog
          </p>
        </li>
      {/each}
    </ul>
  {/snippet}
</Story>

<Story name="Scales">
  {#snippet template(_args, context)}
    {@const tokens = tokensFor(context.globals)}
    <dl class="grid gap-x-xl gap-y-xs text-body-sm md:grid-cols-[auto_1fr]">
      {#each [
        'font-family.',
        'font-size.',
        'font-weight.',
        'line-height.',
        'letter-spacing.',
      ] as prefix (prefix)}
        {#each byPrefix(tokens, prefix) as token (token.id)}
          <dt><code class="text-code-sm text-fg">{token.id}</code></dt>
          <dd class="text-fg-muted">{formatValue(token)}</dd>
        {/each}
      {/each}
    </dl>
  {/snippet}
</Story>
