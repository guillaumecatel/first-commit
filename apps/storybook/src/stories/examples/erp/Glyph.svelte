<script lang="ts">
  import * as Icon from '@first-commit/components/icon'

  import { ICONS, type IconName } from './icons'

  interface Props {
    name: IconName
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
    /** Accessible name; decorative without it. */
    label?: string
  }

  let { name, size = 'md', label }: Props = $props()
</script>

<Icon.Root
  {size}
  {label}
>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d={ICONS[name]} />
  </svg>
</Icon.Root>
