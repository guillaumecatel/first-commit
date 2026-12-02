<script lang="ts">
  import * as Badge from '@first-commit/components/badge'

  // Illustration only: one image for assistive technologies.
  const KPIS = [
    { label: 'Cash', value: '€2.48M', trend: '+4.2%' },
    { label: 'Burn', value: '€182k', trend: '−6.1%' },
    { label: 'Runway', value: '22 mo', trend: '+2 mo' },
  ]
  const BARS = [42, 55, 48, 63, 58, 71, 66, 78, 74, 86, 81, 92]
  const TRANSACTIONS = [
    { vendor: 'Cloud hosting', amount: '€4,210', matched: true },
    { vendor: 'Office lease', amount: '€12,800', matched: true },
    { vendor: 'Design agency', amount: '€6,450', matched: false },
  ]
</script>

<div
  role="img"
  aria-label="The Orbitale dashboard: cash, burn and runway, a revenue chart rising over twelve months, and transactions matched automatically."
  class="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl"
>
  <div class="flex items-center gap-2xs border-b border-border px-md py-xs">
    {#each [0, 1, 2] as dot (dot)}
      <span class="size-icon-xs rounded-full bg-neutral-subtle"></span>
    {/each}
    <span class="ms-sm text-caption text-fg-muted">app.orbitale.example</span>
  </div>

  <div class="flex flex-col gap-md p-md md:p-lg">
    <div class="grid grid-cols-3 gap-sm">
      {#each KPIS as kpi (kpi.label)}
        <div class="flex flex-col gap-3xs rounded-lg bg-surface-sunken p-sm">
          <span class="text-caption text-fg-muted">{kpi.label}</span>
          <span class="text-heading-sm text-fg">{kpi.value}</span>
          <span class="text-caption text-success-fg">{kpi.trend}</span>
        </div>
      {/each}
    </div>

    <div class="flex h-5xl items-end gap-2xs">
      {#each BARS as bar, index (index)}
        <span
          class="flex-1 rounded-t-sm {index === BARS.length - 1
            ? 'bg-accent-solid'
            : 'bg-neutral-subtle-hover'}"
          style:height="{bar}%"
        ></span>
      {/each}
    </div>

    <ul class="flex flex-col divide-y divide-border">
      {#each TRANSACTIONS as transaction (transaction.vendor)}
        <li class="flex items-center gap-sm py-xs text-body-sm">
          <span class="me-auto text-fg">{transaction.vendor}</span>
          <span class="text-fg-muted">{transaction.amount}</span>
          <Badge.Root
            size="sm"
            tone={transaction.matched ? 'success' : 'warning'}
            >{transaction.matched ? 'Matched' : 'Review'}</Badge.Root
          >
        </li>
      {/each}
    </ul>
  </div>
</div>
