/** Fake, deterministic data of the ERP example. */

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

export const ORDERS: Order[] = Array.from({ length: 26 }, (_, i) => {
  const day = 28 - (i % 28)
  return {
    id: `SO-${String(1042 - i).padStart(5, '0')}`,
    customer: CUSTOMERS[(i * 7) % CUSTOMERS.length],
    date: `2026-11-${String(day).padStart(2, '0')}`,
    warehouse: WAREHOUSES[i % WAREHOUSES.length].value,
    status: STATUSES[(i * 3) % STATUSES.length].value,
    total: Math.round(((i * 7919) % 4800) + 120) + (i % 4) * 0.25,
  }
})

export const NAVIGATION = [
  { id: 'dashboard', label: 'Dashboard', icon: 'home' },
  { id: 'orders', label: 'Sales orders', icon: 'cart' },
  { id: 'inventory', label: 'Inventory', icon: 'box' },
  { id: 'customers', label: 'Customers', icon: 'users' },
  { id: 'invoices', label: 'Invoices', icon: 'file' },
  { id: 'reports', label: 'Reports', icon: 'chart' },
  { id: 'settings', label: 'Settings', icon: 'cog' },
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
