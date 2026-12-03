<script lang="ts">
  import * as Badge from '@first-commit/components/badge'
  import * as Button from '@first-commit/components/button'
  import * as Card from '@first-commit/components/card'
  import * as Dialog from '@first-commit/components/dialog'
  import * as Field from '@first-commit/components/field'
  import * as Input from '@first-commit/components/input'
  import * as NumberInput from '@first-commit/components/number-input'
  import * as Pagination from '@first-commit/components/pagination'
  import * as Portal from '@first-commit/components/portal'
  import * as Progress from '@first-commit/components/progress'
  import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left'
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'
  import MinusIcon from '@lucide/svelte/icons/minus'
  import PlusIcon from '@lucide/svelte/icons/plus'
  import XIcon from '@lucide/svelte/icons/x'

  import {
    currency,
    type Order,
    STATUS_TONE,
    STATUSES,
    shortDate,
    WAREHOUSES,
  } from './data'
  import FilterSelect from './FilterSelect.svelte'

  interface Props {
    orders: Order[]
    onCreate: (order: Omit<Order, 'id' | 'date' | 'status'>) => void
  }

  let { orders, onCreate }: Props = $props()

  const PAGE_SIZE = 8

  // ---------------------------------------------------------------- filters

  let query = $state('')
  let status = $state<string[]>([])
  let warehouse = $state<string[]>([])
  let page = $state(1)

  const filtered = $derived(
    orders.filter(
      (order) =>
        (!status[0] || order.status === status[0]) &&
        (!warehouse[0] || order.warehouse === warehouse[0]) &&
        `${order.id} ${order.customer}`
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    ),
  )
  const visible = $derived(
    filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
  )

  // Back to the first page when the filters change.
  $effect(() => {
    void [query, status, warehouse]
    page = 1
  })

  // ---------------------------------------------------------------- figures

  const revenue = $derived(
    orders
      .filter((order) => order.status !== 'cancelled')
      .reduce((sum, order) => sum + order.total, 0),
  )
  const pending = $derived(
    orders.filter((order) => order.status === 'pending').length,
  )
  const delivered = $derived(
    orders.filter((order) => order.status === 'delivered').length,
  )

  const statusLabel = (value: string) =>
    STATUSES.find((s) => s.value === value)?.label ?? value
  const warehouseLabel = (value: string) =>
    WAREHOUSES.find((w) => w.value === value)?.label ?? value

  // ---------------------------------------------------------------- new order

  let dialogOpen = $state(false)
  let customer = $state('')
  let newWarehouse = $state<string[]>(['lyon'])
  let amount = $state('250')

  function submit(event: SubmitEvent) {
    event.preventDefault()
    if (!customer.trim()) return
    onCreate({
      customer: customer.trim(),
      warehouse: newWarehouse[0] ?? 'lyon',
      total: Number(amount) || 0,
    })
    customer = ''
    dialogOpen = false
  }
</script>

<div class="flex flex-col gap-xl p-md md:p-xl">
  <!-- Page header -->
  <div class="flex flex-wrap items-end justify-between gap-md">
    <div class="flex flex-col gap-3xs">
      <p class="text-label-sm text-fg-muted">Sales</p>
      <h1 class="text-heading-lg text-fg">Sales orders</h1>
    </div>

    <Button.Root onclick={() => (dialogOpen = true)}>
      <PlusIcon />
      New order
    </Button.Root>
    <Dialog.Root bind:open={dialogOpen}>
      <Portal.Root>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Title>New sales order</Dialog.Title>
            <Dialog.Description>
              The order is created as pending until the warehouse confirms it.
            </Dialog.Description>
            <form
              class="flex flex-col gap-md"
              onsubmit={submit}
            >
              <Field.Root required>
                <Field.Label>
                  Customer
                  <Field.RequiredIndicator />
                </Field.Label>
                <Field.Input
                  bind:value={customer}
                  autocomplete="organization"
                />
              </Field.Root>
              <div class="grid gap-md sm:grid-cols-2">
                <FilterSelect
                  label="Warehouse"
                  items={WAREHOUSES}
                  bind:value={newWarehouse}
                  placeholder="Choose a warehouse"
                  size="md"
                />
                <NumberInput.Root
                  bind:value={amount}
                  min={0}
                  step={10}
                >
                  <NumberInput.Label>Amount (EUR)</NumberInput.Label>
                  <NumberInput.Control>
                    <NumberInput.DecrementTrigger aria-label="Decrease amount"
                      ><MinusIcon /></NumberInput.DecrementTrigger
                    >
                    <NumberInput.Input />
                    <NumberInput.IncrementTrigger aria-label="Increase amount"
                      ><PlusIcon /></NumberInput.IncrementTrigger
                    >
                  </NumberInput.Control>
                </NumberInput.Root>
              </div>
              <div class="flex justify-end gap-sm">
                <Button.Root
                  variant="ghost"
                  tone="neutral"
                  onclick={() => (dialogOpen = false)}
                  >Cancel</Button.Root
                >
                <Button.Root type="submit">Create order</Button.Root>
              </div>
            </form>
            <Dialog.CloseTrigger aria-label="Close"
              ><XIcon /></Dialog.CloseTrigger
            >
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal.Root>
    </Dialog.Root>
  </div>

  <!-- Key figures -->
  <ul
    aria-label="Key figures"
    class="grid gap-md sm:grid-cols-2 xl:grid-cols-4"
  >
    <li>
      <Card.Root class="h-full">
        <Card.Description>Revenue (November)</Card.Description>
        <p class="text-heading-lg text-fg tabular-nums">
          {currency.format(revenue)}
        </p>
        <Badge.Root
          tone="success"
          size="sm"
          >+12.4% vs October</Badge.Root
        >
      </Card.Root>
    </li>
    <li>
      <Card.Root class="h-full">
        <Card.Description>Orders</Card.Description>
        <p class="text-heading-lg text-fg tabular-nums">{orders.length}</p>
        <Badge.Root
          tone="info"
          size="sm"
          >{pending} pending</Badge.Root
        >
      </Card.Root>
    </li>
    <li>
      <Card.Root class="h-full">
        <Card.Description>Average basket</Card.Description>
        <p class="text-heading-lg text-fg tabular-nums">
          {currency.format(revenue / Math.max(1, orders.length))}
        </p>
        <Badge.Root
          tone="danger"
          size="sm"
          >−3.1% vs October</Badge.Root
        >
      </Card.Root>
    </li>
    <li>
      <Card.Root class="h-full">
        <Progress.Root
          value={Math.round((delivered / Math.max(1, orders.length)) * 100)}
          tone="success"
        >
          <Progress.Label>Delivered</Progress.Label>
          <Progress.ValueText />
          <Progress.Track>
            <Progress.Range />
          </Progress.Track>
        </Progress.Root>
        <p class="text-caption text-fg-muted">
          {delivered} of {orders.length} orders
        </p>
      </Card.Root>
    </li>
  </ul>

  <!-- Orders -->
  <section
    aria-labelledby="orders-title"
    class="flex flex-col gap-md"
  >
    <div class="flex flex-wrap items-end gap-md">
      <h2
        id="orders-title"
        class="me-auto text-heading-sm text-fg"
      >
        Orders
      </h2>
      <div class="flex w-full flex-col gap-2xs sm:w-auto">
        <label
          for="orders-search"
          class="text-label-md text-fg"
          >Search</label
        >
        <Input.Root
          id="orders-search"
          type="search"
          size="sm"
          placeholder="Order or customer"
          bind:value={query}
        />
      </div>
      <FilterSelect
        label="Status"
        items={STATUSES}
        bind:value={status}
        placeholder="All statuses"
        class="w-full sm:w-layout-xs"
      />
      <FilterSelect
        label="Warehouse"
        items={WAREHOUSES}
        bind:value={warehouse}
        placeholder="All warehouses"
        class="w-full sm:w-layout-xs"
      />
    </div>

    <div class="overflow-x-auto rounded-lg border border-border bg-surface">
      <table class="w-full border-collapse text-body-sm">
        <caption class="sr-only">
          Sales orders, {filtered.length} results
        </caption>
        <thead class="bg-bg-subtle text-label-sm text-fg-muted">
          <tr class="border-b border-border">
            <th
              scope="col"
              class="px-md py-sm text-start font-medium"
            >
              Order
            </th>
            <th
              scope="col"
              class="px-md py-sm text-start font-medium"
            >
              Customer
            </th>
            <th
              scope="col"
              class="hidden px-md py-sm text-start font-medium md:table-cell"
            >
              Date
            </th>
            <th
              scope="col"
              class="hidden px-md py-sm text-start font-medium lg:table-cell"
            >
              Warehouse
            </th>
            <th
              scope="col"
              class="px-md py-sm text-start font-medium"
            >
              Status
            </th>
            <th
              scope="col"
              class="px-md py-sm text-end font-medium"
            >
              Total
            </th>
          </tr>
        </thead>
        <tbody>
          {#each visible as order (order.id)}
            <tr
              class="border-b border-border last:border-b-0 hover:bg-neutral-subtle"
            >
              <th
                scope="row"
                class="px-md py-sm text-start font-medium whitespace-nowrap text-fg"
              >
                {order.id}
              </th>
              <td class="px-md py-sm text-fg">{order.customer}</td>
              <td
                class="hidden px-md py-sm whitespace-nowrap text-fg-muted md:table-cell"
              >
                {shortDate.format(new Date(order.date))}
              </td>
              <td class="hidden px-md py-sm text-fg-muted lg:table-cell">
                {warehouseLabel(order.warehouse)}
              </td>
              <td class="px-md py-sm">
                <Badge.Root
                  size="sm"
                  tone={STATUS_TONE[order.status]}
                >
                  {statusLabel(order.status)}
                </Badge.Root>
              </td>
              <td
                class="px-md py-sm text-end whitespace-nowrap text-fg tabular-nums"
              >
                {currency.format(order.total)}
              </td>
            </tr>
          {:else}
            <tr>
              <td
                colspan="6"
                class="px-md py-xl text-center text-fg-muted"
              >
                No order matches these filters.
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>

    {#if filtered.length > PAGE_SIZE}
      <Pagination.Root
        count={filtered.length}
        pageSize={PAGE_SIZE}
        bind:page
        size="sm"
        class="justify-end"
        aria-label="Orders pages"
      >
        <Pagination.PrevTrigger aria-label="Previous page"
          ><ChevronLeftIcon /></Pagination.PrevTrigger
        >
        <Pagination.Context>
          {#snippet render(pagination)}
            {#each pagination().pages as item, index (index)}
              {#if item.type === 'page'}
                <Pagination.Item {...item}>{item.value}</Pagination.Item>
              {:else}
                <Pagination.Ellipsis {index}>…</Pagination.Ellipsis>
              {/if}
            {/each}
          {/snippet}
        </Pagination.Context>
        <Pagination.NextTrigger aria-label="Next page"
          ><ChevronRightIcon /></Pagination.NextTrigger
        >
      </Pagination.Root>
    {/if}
  </section>
</div>
