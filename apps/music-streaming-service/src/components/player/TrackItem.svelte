<script lang="ts">
  import * as Item from '@first-commit/components/item'
  import { formatTime } from '@first-commit/components/patterns/audio-player'
  import * as Text from '@first-commit/components/text'
  import type { Snippet } from 'svelte'
  import { findCollection, type Track } from '../../data/catalog'
  import Cover from '../Cover.svelte'

  /** A track of the queue: its cover, title, artist and length. */
  interface Props {
    track: Track
    current?: boolean
    /** Actions after the length (a play button). */
    actions?: Snippet
  }

  let { track, current = false, actions }: Props = $props()

  const album = $derived(findCollection(track.album))
</script>

<Item.Root
  as="li"
  padding="sm"
  {current}
>
  {#if album}
    <Item.Media
      ><Cover
        collection={album}
        size="sm"
      /></Item.Media
    >
  {/if}
  <Item.Content>
    <Item.Title>{track.title}</Item.Title>
    <Item.Description>{track.artist}</Item.Description>
  </Item.Content>
  <Item.Actions>
    <Text.Root
      as="span"
      variant="code-sm"
      tone="subtle"
      numeric
      >{formatTime(track.duration)}</Text.Root
    >
    {@render actions?.()}
  </Item.Actions>
</Item.Root>
