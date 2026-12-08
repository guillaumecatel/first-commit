<script lang="ts">
  import * as Grid from '@first-commit/svelte/layout/grid'

  import CollectionCard from './CollectionCard.svelte'

  /**
   * A grid of album or playlist cards. The list and its items render in
   * one island: an island per card would put `astro-island` elements
   * between the list and its items.
   */
  interface Props {
    ids: readonly string[]
    /**
     * Loads the covers with the page: for a grid in the first screen,
     * whose first cover is often its largest paint.
     */
    eager?: boolean
  }

  let { ids, eager = false }: Props = $props()
</script>

<Grid.Root
  as="ul"
  minItemWidth="6xl"
  gap="lg"
>
  {#each ids as id (id)}
    <CollectionCard
      {id}
      {eager}
    />
  {/each}
</Grid.Root>
