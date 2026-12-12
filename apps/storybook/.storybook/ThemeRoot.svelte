<script lang="ts">
  import { modifiers } from '@guillaumecatel/design-tokens/modifiers'
  import * as Locale from '@guillaumecatel/svelte/utilities/locale'
  import type { Snippet } from 'svelte'

  import { getTextDirection } from '../src/translations/runtime.js'

  interface Props {
    /** Selected context of every modifier, from the toolbar globals. */
    contexts: Record<string, string>
    /** `single` renders the story once; `themes` once per theme, side by side. */
    layout: 'single' | 'themes'
    /** Locale of the toolbar, already applied to Paraglide and <html>. */
    locale: string
    children: Snippet
  }

  let { contexts, layout, locale, children }: Props = $props()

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

<!-- Messages are read when the story renders: a new locale renders it again.
     The provider gives the components their locale and text direction; the
     wrapper sets `lang` and `dir` on the story itself, because the docs pages
     keep their own (English, left to right) around it. -->
{#key locale}
  <Locale.Provider {locale}>
    <div
      class="contents"
      lang={locale}
      dir={getTextDirection(locale)}
    >
      {@render story()}
    </div>
  </Locale.Provider>
{/key}

{#snippet story()}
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
{/snippet}
