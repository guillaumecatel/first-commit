<script lang="ts">
  import type { LucideProps } from '@lucide/svelte'
  import type { Component } from 'svelte'

  /**
   * A Lucide icon in an `.astro` file: `<LucideIcon icon={BellIcon} />`.
   * Astro's type checker misreads Lucide's Svelte 5 components used
   * directly; rendered through this one, they check and render as usual.
   * Decorative: name the button or link that holds it.
   */
  interface Props extends LucideProps {
    icon: Component<LucideProps>
  }

  let { icon: Icon, ...props }: Props = $props()
</script>

<Icon
  aria-hidden="true"
  {...props}
/>
