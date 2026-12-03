/**
 * Content of the SaaS landing page example. Orbitale is a fictional product;
 * every company and person below is made up.
 */
import type { LucideIcon } from '@lucide/svelte'
import ChartColumnIcon from '@lucide/svelte/icons/chart-column'
import CheckIcon from '@lucide/svelte/icons/check'
import FlagIcon from '@lucide/svelte/icons/flag'
import GlobeIcon from '@lucide/svelte/icons/globe'
import LinkIcon from '@lucide/svelte/icons/link'
import PlugIcon from '@lucide/svelte/icons/plug'
import RefreshCwIcon from '@lucide/svelte/icons/refresh-cw'
import ShieldCheckIcon from '@lucide/svelte/icons/shield-check'
import ZapIcon from '@lucide/svelte/icons/zap'

export const PRODUCT = {
  name: 'Orbitale',
  url: 'https://orbitale.example',
  title: 'Orbitale — Close your books in days, not weeks',
  description:
    'Orbitale automates reconciliation, approvals and reporting for finance teams, so month-end close takes days instead of weeks.',
  image: 'https://orbitale.example/og-image.png',
} as const

export const NAVIGATION = [
  { href: '#features', label: 'Features' },
  { href: '#customers', label: 'Customers' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
] as const

export interface Customer {
  name: string
  /** Filled 32×32 mark drawn before the wordmark. */
  mark: string
}

/** Fictional customers, drawn as inline SVG logos. */
export const CUSTOMERS: Customer[] = [
  { name: 'Halden', mark: 'M2 27 12 7l6 11 4-6 8 15Z' },
  {
    name: 'Brightmoor',
    mark: 'M16 8a9 9 0 0 1 9 9H7a9 9 0 0 1 9-9ZM4 21h24v3H4Zm4 5h16v3H8Z',
  },
  { name: 'Kestrel Labs', mark: 'M2 22 16 6l14 16h-7l-7-8-7 8Z' },
  {
    name: 'Osterby',
    mark: 'M16 3 28 10v12L16 29 4 22V10Zm0 7-6 3.5v5L16 22l6-3.5v-5Z',
  },
  { name: 'Parcival', mark: 'M4 5h24v6H4Zm0 8h17v6H4Zm0 8h10v6H4Z' },
  { name: 'Lumen & Co', mark: 'M16 2l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z' },
]

export interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

export const FEATURES: [Feature, ...Feature[]] = [
  {
    icon: RefreshCwIcon,
    title: 'Automatic reconciliation',
    description:
      'Bank feeds, card transactions and invoices are matched as they arrive. You only review the exceptions.',
  },
  {
    icon: CheckIcon,
    title: 'Approval workflows',
    description:
      'Route spend to the right approver by amount, team or vendor, with a full audit trail.',
  },
  {
    icon: ChartColumnIcon,
    title: 'Real-time reporting',
    description:
      'Cash, burn and budget against actuals, always up to date. No more spreadsheets exported on the 3rd.',
  },
  {
    icon: GlobeIcon,
    title: 'Multi-entity and currency',
    description:
      'Consolidate subsidiaries in 40 currencies with exchange rates applied automatically.',
  },
  {
    icon: PlugIcon,
    title: '200+ integrations',
    description:
      'Connect your ERP, banks, payroll and CRM in minutes. Data flows both ways.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Security first',
    description:
      'SOC 2 Type II, GDPR, SSO and granular roles. Your data is hosted in the EU.',
  },
]

export const STATS = [
  { value: '68%', label: 'faster month-end close' },
  { value: '12 h', label: 'saved per accountant every week' },
  { value: '2,400+', label: 'finance teams on Orbitale' },
] as const

export interface Testimonial {
  quote: string
  name: string
  role: string
  initials: string
}

export const TESTIMONIALS: [Testimonial, ...Testimonial[]] = [
  {
    quote:
      'We went from a twelve-day close to four. The team finally spends its time on analysis instead of chasing receipts.',
    name: 'Inès Marchal',
    role: 'CFO, Halden',
    initials: 'IM',
  },
  {
    quote:
      'Approvals used to live in email threads. Now every purchase has an owner, a budget and a trail our auditors love.',
    name: 'Tomás Okafor',
    role: 'Head of Finance, Kestrel Labs',
    initials: 'TO',
  },
  {
    quote:
      'Consolidating three entities in two currencies took a week. With Orbitale it is a report we open on Monday morning.',
    name: 'Sanna Lindqvist',
    role: 'Controller, Osterby',
    initials: 'SL',
  },
]

export type Billing = 'monthly' | 'yearly'

export interface Plan {
  id: string
  name: string
  description: string
  /** Price per month, by billing period; `null` for a quote. */
  price: Record<Billing, number> | null
  features: string[]
  cta: string
  featured?: boolean
}

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For small teams getting their first close under control.',
    price: { monthly: 49, yearly: 39 },
    features: [
      'Up to 3 users',
      '1 entity',
      'Bank and card reconciliation',
      'Standard reports',
    ],
    cta: 'Start free trial',
  },
  {
    id: 'growth',
    name: 'Growth',
    description: 'For scaling companies that need approvals and budgets.',
    price: { monthly: 149, yearly: 119 },
    features: [
      'Up to 20 users',
      '3 entities',
      'Approval workflows',
      'Budgets and forecasts',
      'Priority support',
    ],
    cta: 'Start free trial',
    featured: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For groups with complex structures and compliance needs.',
    price: null,
    features: [
      'Unlimited users and entities',
      'SSO and audit logs',
      'Custom integrations',
      'Dedicated success manager',
    ],
    cta: 'Talk to sales',
  },
]

export const FAQ = [
  {
    value: 'trial',
    question: 'How does the free trial work?',
    answer:
      'You get every feature of the Growth plan for 14 days. No credit card is required, and your data is kept if you subscribe.',
  },
  {
    value: 'migration',
    question: 'Can you migrate our historical data?',
    answer:
      'Yes. Our team imports your chart of accounts, vendors and up to three years of transactions at no extra cost.',
  },
  {
    value: 'security',
    question: 'Where is our data hosted?',
    answer:
      'In ISO 27001 certified data centers in the European Union. Data is encrypted at rest and in transit.',
  },
  {
    value: 'cancel',
    question: 'Can we cancel at any time?',
    answer:
      'Monthly plans can be cancelled at any time. Yearly plans are billed upfront and can be cancelled at the end of the period.',
  },
] as const

export const FOOTER = [
  {
    title: 'Product',
    links: ['Features', 'Integrations', 'Pricing', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Customers', 'Careers', 'Press'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Guides', 'Security', 'Status'],
  },
] as const

export const STEPS: { icon: LucideIcon; title: string; description: string }[] =
  [
    {
      icon: LinkIcon,
      title: 'Connect your stack',
      description:
        'Link your banks, cards, ERP and payroll in a few clicks. History is imported automatically.',
    },
    {
      icon: ZapIcon,
      title: 'Automate the busywork',
      description:
        'Rules match transactions, chase receipts and route approvals while you sleep.',
    },
    {
      icon: FlagIcon,
      title: 'Close with confidence',
      description:
        'Review the exceptions, sign off the checklist and share reports the same day.',
    },
  ]
