<script lang="ts">
  import * as Icon from '@first-commit/svelte/components/icon'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Inline from '@first-commit/svelte/layout/inline'
  import * as Shell from '@first-commit/svelte/layout/shell'

  import { APP } from '../data/catalog'
  import LogoMark from './LogoMark.svelte'

  /** The logo: the mark, then the name. */
  interface Props {
    /** In the sidebar: the name hides when it narrows to icons. */
    collapsible?: boolean
  }

  let { collapsible = false }: Props = $props()
</script>

<Inline.Root
  gap="xs"
  wrap={false}
>
  <Icon.Root size="md"><LogoMark /></Icon.Root>
  {#if collapsible}
    <Shell.Expanded>
      <Text.Root variant="label-lg">{APP.name}</Text.Root>
    </Shell.Expanded>
  {:else}
    <Text.Root variant="label-lg">{APP.name}</Text.Root>
  {/if}
</Inline.Root>
