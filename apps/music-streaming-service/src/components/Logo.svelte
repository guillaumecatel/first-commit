<script lang="ts">
  import * as AppShell from '@first-commit/components/app-shell'
  import * as Icon from '@first-commit/components/icon'
  import * as Inline from '@first-commit/components/inline'
  import * as Text from '@first-commit/components/text'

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
    <AppShell.Expanded>
      <Text.Root variant="label-lg">{APP.name}</Text.Root>
    </AppShell.Expanded>
  {:else}
    <Text.Root variant="label-lg">{APP.name}</Text.Root>
  {/if}
</Inline.Root>
