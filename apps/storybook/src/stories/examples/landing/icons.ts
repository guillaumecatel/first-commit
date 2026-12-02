/** SVG paths (24×24, stroked) of the icons of the landing page example. */
export const ICONS = {
  logo: 'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M21 3l-6 6',
  menu: 'M4 6h16M4 12h16M4 18h16',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'm6 9 6 6 6-6',
  check: 'M20 6 9 17l-5-5',
  sync: 'M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8M21 4v5h-5M3 20v-5h5',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  globe:
    'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18',
  plug: 'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z',
} as const

export type IconName = keyof typeof ICONS
