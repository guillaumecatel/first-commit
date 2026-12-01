<script
  lang="ts"
  module
>
  import * as Badge from '@first-commit/components/badge'
  import * as Input from '@first-commit/components/input'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import {
    isExportStory,
    sanitize,
    storyNameFromExport,
    toId,
  } from 'storybook/internal/csf'
  import { expect } from 'storybook/test'

  const { Story } = defineMeta({
    title: 'Components/All',
    parameters: {
      layout: 'fullscreen',
      docs: {
        description: {
          component:
            'Every primitive and component of `@first-commit/components`, discovered from the story files: adding a story adds it here.',
        },
      },
    },
    tags: ['!autodocs'],
  })

  // ---------------------------------------------------------------- discovery

  interface StoryModule {
    default: {
      title: string
      parameters?: { docs?: { description?: { component?: string } } }
    }
    [exportName: string]: unknown
  }

  // Every story file but this one (import.meta.glob needs literal patterns).
  const modules = import.meta.glob<StoryModule>(
    [
      './*.stories.svelte',
      '../utilities/*.stories.svelte',
      '!./All.stories.svelte',
    ],
    { eager: true },
  )
  const sources = import.meta.glob<string>(
    [
      './*.stories.svelte',
      '../utilities/*.stories.svelte',
      '!./All.stories.svelte',
    ],
    { eager: true, query: '?raw', import: 'default' },
  )
  /** Modules of the component library, one folder each (recipes excepted). */
  const packages = Object.keys(
    import.meta.glob('../../../../../packages/components/src/*/index.ts'),
  )
    .map((path) => path.split('/').at(-2) ?? '')
    .filter((name) => name !== 'recipes')

  interface Entry {
    name: string
    group: string
    description: string
    /** First story of the file, shown as the preview. */
    storyId: string
    docsId: string
    stories: number
    /** `@first-commit/components/<module>` imported by the story file. */
    modules: string[]
  }

  const entries: Entry[] = Object.entries(modules)
    .map(([path, module]) => {
      const { title, parameters } = module.default
      const exports = Object.keys(module).filter((key) =>
        isExportStory(
          key,
          module.default as Parameters<typeof isExportStory>[1],
        ),
      )
      return {
        name: title.split('/').at(-1) ?? title,
        group: title.split('/')[0],
        description: (parameters?.docs?.description?.component ?? '')
          .replace(/\s*Full documentation can be found at \S+/, '')
          .trim(),
        storyId: toId(title, storyNameFromExport(exports[0] ?? 'default')),
        docsId: `${sanitize(title)}--docs`,
        stories: exports.length,
        modules: [
          ...(sources[path] ?? '').matchAll(
            /from '@first-commit\/components\/([\w-]+)'/g,
          ),
        ].map((match) => match[1]),
      }
    })
    .sort((a, b) => a.name.localeCompare(b.name))

  const GROUPS = ['Components', 'Utilities']

  /**
   * Previews are the stories themselves, in Storybook's iframe: `embed=true`
   * renders them without running their play function. The test runner does
   * not serve that iframe, so tests check the cards only.
   */
  const canPreview = () =>
    typeof window !== 'undefined' &&
    window.location.pathname.endsWith('iframe.html')

  /** Toolbar globals, forwarded to the previews so they match the page. */
  const previewUrl = (storyId: string, globals: Record<string, unknown>) => {
    const forwarded = ['theme', 'brand', 'density', 'motion']
      .filter((name) => typeof globals[name] === 'string')
      .map((name) => `${name}:${globals[name]}`)
      .join(';')
    return `iframe.html?id=${storyId}&viewMode=story&embed=true${forwarded ? `&globals=${forwarded}` : ''}`
  }
</script>

<Story
  name="All components"
  play={async ({ canvas }) => {
    // Every module of the library is documented by a story.
    const covered = new Set(entries.flatMap((entry) => entry.modules))
    const missing = packages.filter((name) => !covered.has(name))
    await expect(missing, 'modules without a story').toEqual([])

    await expect(
      canvas.getAllByRole('article').length,
      'one card per story file',
    ).toBe(entries.length)
  }}
>
  {#snippet template(_args, context)}
    {let query = $state('')}
    {@const filtered = entries.filter((entry) =>
      `${entry.name} ${entry.description}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )}
    {@const previews = canPreview()}

    <div class="flex flex-col gap-2xl p-xl">
      <header class="flex flex-col gap-md">
        <div class="flex flex-wrap items-baseline justify-between gap-sm">
          <h1 class="text-heading-xl text-fg">All components</h1>
          <p class="text-body-sm text-fg-muted">
            {entries.length} story files · {packages.length} modules
          </p>
        </div>
        <div class="flex max-w-layout-sm flex-col gap-2xs">
          <label
            for="catalog-search"
            class="text-label-md text-fg"
            >Filter</label
          >
          <Input.Root
            id="catalog-search"
            type="search"
            placeholder="Button, select, overlay…"
            bind:value={query}
          />
        </div>
      </header>

      {#each GROUPS as group (group)}
        {@const items = filtered.filter((entry) => entry.group === group)}
        {#if items.length}
          <section
            class="flex flex-col gap-md"
            aria-labelledby={`catalog-${group}`}
          >
            <h2
              id={`catalog-${group}`}
              class="text-heading-md text-fg"
            >
              {group}
              <span class="text-body-md text-fg-muted">({items.length})</span>
            </h2>

            <div class="grid gap-md sm:grid-cols-2 xl:grid-cols-3">
              {#each items as entry (entry.docsId)}
                <article
                  aria-labelledby={`catalog-${entry.docsId}`}
                  class="flex flex-col overflow-hidden rounded-lg border border-border bg-surface"
                >
                  {#if previews}
                    <iframe
                      title={`${entry.name} preview`}
                      src={previewUrl(entry.storyId, context.globals)}
                      loading="lazy"
                      tabindex="-1"
                      class="pointer-events-none h-[calc(var(--ds-space-5xl)*2)] w-full border-b border-border bg-bg-canvas"
                    ></iframe>
                  {/if}
                  <div class="flex flex-1 flex-col gap-xs p-md">
                    <div class="flex items-center justify-between gap-sm">
                      <h3
                        id={`catalog-${entry.docsId}`}
                        class="text-heading-xs text-fg"
                      >
                        <a
                          href={`./?path=/docs/${entry.docsId}`}
                          target="_top"
                          class="rounded-xs underline-offset-2 outline-none hover:underline focus-visible:focus-ring"
                        >
                          {entry.name}
                        </a>
                      </h3>
                      <Badge.Root size="sm">
                        {entry.stories}
                        {entry.stories > 1 ? 'stories' : 'story'}
                      </Badge.Root>
                    </div>
                    {#if entry.description}
                      <p class="text-body-sm text-fg-muted">
                        {entry.description}
                      </p>
                    {/if}
                    {#if entry.modules.length}
                      <p class="mt-auto flex flex-wrap gap-xs">
                        {#each entry.modules as name (name)}
                          <code class="text-code-sm text-fg-subtle"
                            >{name}</code
                          >
                        {/each}
                      </p>
                    {/if}
                  </div>
                </article>
              {/each}
            </div>
          </section>
        {/if}
      {/each}

      {#if filtered.length === 0}
        <p class="text-body-md text-fg-muted">
          No component matches “{query}”.
        </p>
      {/if}
    </div>
  {/snippet}
</Story>
