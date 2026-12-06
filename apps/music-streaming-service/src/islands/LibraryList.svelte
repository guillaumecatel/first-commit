<script lang="ts">
  import * as AppShell from '@first-commit/components/app-shell'
  import * as Item from '@first-commit/components/item'
  import * as Link from '@first-commit/components/link'
  import * as Stack from '@first-commit/components/stack'
  import * as Text from '@first-commit/components/text'

  import Cover from '../components/Cover.svelte'
  import { COLLECTIONS, collectionHref, subtitle } from '../data/catalog'
  import { library, player } from '../lib/app'

  /** The collections saved to the library; each one opens its page. */
  interface Props {
    /** Id of the collection open in the page. */
    current?: string
  }

  let { current }: Props = $props()

  const saved = $derived(
    COLLECTIONS.filter((collection) => library.saved.has(collection.id)),
  )

  $effect(() => library.restore())
</script>

{#if saved.length === 0}
  <Text.Root
    variant="body-sm"
    tone="muted"
    >Nothing saved yet. Use the heart of an album to keep it here.</Text.Root
  >
{:else}
  <Stack.Root
    as="ul"
    gap="3xs"
  >
    {#each saved as collection (collection.id)}
      <Item.Root
        as="li"
        padding="md"
        interactive
        current={collection.id === current}
      >
        <Item.Media
          ><Cover
            {collection}
            size="md"
          /></Item.Media
        >
        <!-- In a sidebar narrowed to covers, the texts are hidden visually;
             the overlay link stays out of them, so the whole item is clickable. -->
        <Item.Content>
          <Item.Title>
            <Link.Root
              href={collectionHref(collection.id)}
              underline="none"
              overlay
              current={collection.id === current}
              ><AppShell.Label>{collection.title}</AppShell.Label></Link.Root
            >
          </Item.Title>
          <AppShell.Label as="div">
            <!-- A block, so its line is as high as its own text, not the label's. -->
            <Item.Description as="p">
              {player.isPlayingSource(collection.id)
                ? 'Playing'
                : subtitle(collection)}
            </Item.Description>
          </AppShell.Label>
        </Item.Content>
      </Item.Root>
    {/each}
  </Stack.Root>
{/if}
