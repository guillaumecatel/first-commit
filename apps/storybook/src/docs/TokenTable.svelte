<script
  lang="ts"
  generics="T extends { id: string; aliasOf?: string; $description?: string }"
>
  import type { Snippet } from 'svelte'

  import { cssVar } from './tokens'

  interface Props {
    caption: string
    tokens: T[]
    /** Visual sample of a token. */
    preview?: Snippet<[T]>
    /** Utility class exposing the token, when there is one. */
    utility?: (token: T) => string | undefined
    value: (token: T) => string
    /** Extra column (contrast ratio…). */
    extra?: { header: string; cell: Snippet<[T]> }
  }

  let { caption, tokens, preview, utility, value, extra }: Props = $props()
</script>

<table class="w-full border-collapse text-start text-body-sm">
  <caption class="mb-sm text-start text-heading-xs text-fg">
    {caption}
  </caption>
  <thead>
    <tr class="border-b border-border text-label-sm text-fg-muted">
      {#if preview}
        <th
          scope="col"
          class="py-xs pe-md text-start font-medium"
        >
          Preview
        </th>
      {/if}
      <th
        scope="col"
        class="py-xs pe-md text-start font-medium"
      >
        Token
      </th>
      <th
        scope="col"
        class="py-xs pe-md text-start font-medium"
      >
        Value
      </th>
      {#if extra}
        <th
          scope="col"
          class="py-xs pe-md text-start font-medium"
        >
          {extra.header}
        </th>
      {/if}
    </tr>
  </thead>
  <tbody>
    {#each tokens as token (token.id)}
      <tr class="border-b border-border align-top">
        {#if preview}
          <td class="py-sm pe-md">{@render preview(token)}</td>
        {/if}
        <td class="py-sm pe-md">
          <code class="block text-code-sm text-fg">{token.id}</code>
          <code class="block text-code-sm text-fg-muted"
            >{cssVar(token.id)}</code
          >
          {#if utility?.(token)}
            <code class="block text-code-sm text-accent-fg"
              >{utility(token)}</code
            >
          {/if}
          {#if token.$description}
            <p class="mt-3xs max-w-layout-sm text-caption text-fg-muted">
              {token.$description}
            </p>
          {/if}
        </td>
        <td class="py-sm pe-md">
          <code class="text-code-sm text-fg">{value(token)}</code>
          {#if token.aliasOf}
            <p class="text-caption text-fg-muted">
              → <code class="text-code-sm">{token.aliasOf}</code>
            </p>
          {/if}
        </td>
        {#if extra}
          <td class="py-sm pe-md">{@render extra.cell(token)}</td>
        {/if}
      </tr>
    {/each}
  </tbody>
</table>
