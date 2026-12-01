<script lang="ts">
  import * as Badge from '@first-commit/components/badge'
  import { listItem } from '@first-commit/components/recipes'

  import { NAVIGATION, type PageId } from './data'
  import Glyph from './Glyph.svelte'

  interface Props {
    current: PageId
    onNavigate: (page: PageId) => void
    /** Pending orders, shown next to the orders entry. */
    pending: number
  }

  let { current, onNavigate, pending }: Props = $props()
</script>

<nav
  aria-label="Main"
  class="flex h-full w-full flex-col gap-lg bg-bg-subtle p-sm"
>
  <div class="flex items-center gap-xs px-sm pt-xs">
    <span
      aria-hidden="true"
      class="inline-flex size-xl items-center justify-center rounded-md bg-accent-solid text-label-md text-accent-on-solid"
      >A</span
    >
    <span class="text-heading-xs text-fg">Acme ERP</span>
  </div>

  <ul class="flex flex-col gap-3xs">
    {#each NAVIGATION as item (item.id)}
      <li>
        <button
          type="button"
          aria-current={current === item.id ? 'page' : undefined}
          class="{listItem} focus-visible:focus-ring aria-[current=page]:bg-surface-raised aria-[current=page]:text-fg aria-[current=page]:shadow-xs"
          onclick={() => onNavigate(item.id)}
        >
          <Glyph
            name={item.icon}
            size="sm"
          />
          <span class="flex-1 truncate text-start">{item.label}</span>
          {#if item.id === 'orders' && pending}
            <Badge.Root
              size="sm"
              tone="warning"
            >
              {pending}<span class="sr-only"> pending</span>
            </Badge.Root>
          {/if}
        </button>
      </li>
    {/each}
  </ul>

  <p class="mt-auto px-sm text-caption text-fg-muted">
    Warehouse sync: 2 min ago
  </p>
</nav>
