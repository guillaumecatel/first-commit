<script lang="ts">
  import * as Item from '@first-commit/components/item'
  import * as Link from '@first-commit/components/link'

  import { collectionHref, findCollection } from '../../data/catalog'
  import { player } from '../../lib/app'
  import Cover from '../Cover.svelte'

  /** The track loaded in the player; its title opens the list it plays from. */
  const from = $derived(findCollection(player.source ?? ''))
  const cover = $derived(findCollection(player.current?.album ?? '') ?? from)
</script>

{#if player.current}
  <Item.Root>
    {#if cover}
      <Item.Media
        ><Cover
          collection={cover}
          size="md"
        /></Item.Media
      >
    {/if}
    <Item.Content>
      <Item.Title>
        {#if from}
          <Link.Root
            href={collectionHref(from.id)}
            underline="hover"
            overlay
            >{player.current.title}</Link.Root
          >
        {:else}
          {player.current.title}
        {/if}
      </Item.Title>
      <Item.Description>{player.current.artist}</Item.Description>
    </Item.Content>
  </Item.Root>
{/if}
