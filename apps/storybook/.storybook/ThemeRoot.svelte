<script lang="ts">
  import { modifiers } from '@first-commit/design-tokens/modifiers'
  import type { Snippet } from 'svelte'

  interface Props {
    /** Selected context of every modifier, from the toolbar globals. */
    contexts: Record<string, string>
    /** `single` renders the story once; `themes` once per theme, side by side. */
    layout: 'single' | 'themes'
    children: Snippet
  }

  let { contexts, layout, children }: Props = $props()

  const themes = modifiers.find((m) => m.name === 'theme')?.contexts ?? []

  // Applied on <html>, so portalled content (dialogs, popovers, toasts) is
  // themed too.
  $effect(() => {
    const root = document.documentElement
    for (const { name, attribute } of modifiers) {
      const context = contexts[name]
      if (context) root.setAttribute(attribute, context)
      else root.removeAttribute(attribute)
    }
  })
</script>

{#if layout === 'themes'}
  <div class="grid gap-lg md:grid-cols-3">
    {#each themes as theme (theme)}
      <section
        data-theme={theme}
        aria-label={`Theme: ${theme}`}
        class="flex flex-col gap-md rounded-lg border border-border bg-bg-canvas p-lg text-fg"
      >
        <p class="text-caption text-fg-muted">{theme}</p>
        {@render children()}
      </section>
    {/each}
  </div>
{:else}
  {@render children()}
{/if}
