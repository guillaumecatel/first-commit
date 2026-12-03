/** Fake, deterministic data of the ERP example. */

import ChartColumnIcon from '@lucide/svelte/icons/chart-column'
import FileTextIcon from '@lucide/svelte/icons/file-text'
import HouseIcon from '@lucide/svelte/icons/house'
import PackageIcon from '@lucide/svelte/icons/package'
import SettingsIcon from '@lucide/svelte/icons/settings'
import ShoppingCartIcon from '@lucide/svelte/icons/shopping-cart'
import UsersIcon from '@lucide/svelte/icons/users'

export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export interface Order {
  id: string
  customer: string
  date: string
  warehouse: string
  status: OrderStatus
  total: number
}

export const STATUSES: { value: OrderStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'processing', label: 'Processing' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
]

/** Badge tone of each status. */
export const STATUS_TONE = {
  pending: 'warning',
  processing: 'info',
  shipped: 'accent',
  delivered: 'success',
  cancelled: 'danger',
} as const

export const WAREHOUSES = [
  { value: 'lyon', label: 'Lyon' },
  { value: 'lille', label: 'Lille' },
  { value: 'nantes', label: 'Nantes' },
]

const CUSTOMERS = [
  'Atelier Durand',
  'Boulangerie Martin',
  'Café des Arts',
  'Garage Lefèvre',
  'Hôtel Bellevue',
  'Imprimerie Morel',
  'Librairie Petit',
  'Menuiserie Roux',
  'Pharmacie Girard',
  'Studio Bonnet',
]

/** Cycles through a non-empty list. */
const pick = <T>(list: readonly T[], index: number): T =>
  list[index % list.length] as T

export const ORDERS: Order[] = Array.from({ length: 26 }, (_, i) => {
  const day = 28 - (i % 28)
  return {
    id: `SO-${String(1042 - i).padStart(5, '0')}`,
    customer: pick(CUSTOMERS, i * 7),
    date: `2026-11-${String(day).padStart(2, '0')}`,
    warehouse: pick(WAREHOUSES, i).value,
    status: pick(STATUSES, i * 3).value,
    total: Math.round(((i * 7919) % 4800) + 120) + (i % 4) * 0.25,
  }
})

export const NAVIGATION = [
  { id: 'dashboard', label: 'Dashboard', icon: HouseIcon },
  { id: 'orders', label: 'Sales orders', icon: ShoppingCartIcon },
  { id: 'inventory', label: 'Inventory', icon: PackageIcon },
  { id: 'customers', label: 'Customers', icon: UsersIcon },
  { id: 'invoices', label: 'Invoices', icon: FileTextIcon },
  { id: 'reports', label: 'Reports', icon: ChartColumnIcon },
  { id: 'settings', label: 'Settings', icon: SettingsIcon },
] as const

export type PageId = (typeof NAVIGATION)[number]['id']

export const currency = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'EUR',
})

export const shortDate = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
})
