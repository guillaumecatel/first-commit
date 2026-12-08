<script
  module
  lang="ts"
>
  import { player } from '../../lib/app'

  /**
   * The track the player bar shows. It follows the player through a view
   * transition, so it is shared by the two layouts of the bar. Raw, and
   * replaced whole: a deep state would wrap the track in a proxy, and the
   * comparison with the player's track would never hold.
   */
  let shown = $state.raw({ track: player.current, source: player.source })
</script>

<script lang="ts">
  import * as Item from '@first-commit/svelte/components/item'
  import * as Link from '@first-commit/svelte/components/link'
  import { flushSync } from 'svelte'

  import { collectionHref, findCollection } from '../../data/catalog'
  import { changeTrack, nowPlayingTransition } from '../../lib/transitions'
  import Cover from '../Cover.svelte'

  /** The track loaded in the player; its title opens the list it plays from. */
  interface Props {
    /** Animates the changes of track: one `Current` per bar. */
    animate?: boolean
  }

  let { animate = false }: Props = $props()

  const from = $derived(findCollection(shown.source ?? ''))
  const cover = $derived(findCollection(shown.track?.album ?? '') ?? from)

  $effect(() => {
    if (!animate) return
    const { current: track, source } = player
    if (track === shown.track && source === shown.source) return
    const update = () => {
      shown = { track, source }
    }
    // The first track appears without a transition.
    if (!shown.track || track?.id === shown.track.id) update()
    else
      changeTrack(() => {
        update()
        flushSync()
      })
  })
</script>

{#if shown.track}
  <Item.Root>
    {#if cover}
      <Item.Media
        ><Cover
          collection={cover}
          size="md"
        /></Item.Media
      >
    {/if}
    <Item.Content style={nowPlayingTransition}>
      <Item.Title>
        {#if from}
          <Link.Root
            href={collectionHref(from.id)}
            underline="hover"
            >{shown.track.title}</Link.Root
          >
        {:else}
          {shown.track.title}
        {/if}
      </Item.Title>
      <Item.Description>{shown.track.artist}</Item.Description>
    </Item.Content>
  </Item.Root>
{/if}
