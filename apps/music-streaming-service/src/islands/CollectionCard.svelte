<script lang="ts">
  import * as Link from '@first-commit/svelte/components/link'
  import * as MediaCard from '@first-commit/svelte/components/media-card'

  import Cover from '../components/Cover.svelte'
  import * as Player from '../components/player'
  import { collectionHref, findCollection, subtitle } from '../data/catalog'

  /** A card of an album or a playlist: opens it, or plays it. */
  interface Props {
    id: string
    as?: 'div' | 'li' | 'article'
    /** Loads the cover with the page, for a card in the first screen. */
    eager?: boolean
  }

  let { id, as = 'li', eager = false }: Props = $props()

  const collection = $derived(findCollection(id))
</script>

{#if collection}
  <MediaCard.Root
    {as}
    interactive
  >
    <MediaCard.Media>
      <Cover
        {collection}
        loading={eager ? 'eager' : 'lazy'}
        transition
      />
      <MediaCard.Action>
        <Player.PlayButton
          tracks={collection.tracks}
          source={collection.id}
          label="Play {collection.title}"
          pauseLabel="Pause"
        />
      </MediaCard.Action>
    </MediaCard.Media>
    <MediaCard.Content>
      <MediaCard.Title>
        <Link.Root
          href={collectionHref(collection.id)}
          underline="hover"
          overlay
          >{collection.title}</Link.Root
        >
      </MediaCard.Title>
      <MediaCard.Description>{subtitle(collection)}</MediaCard.Description>
    </MediaCard.Content>
  </MediaCard.Root>
{/if}
