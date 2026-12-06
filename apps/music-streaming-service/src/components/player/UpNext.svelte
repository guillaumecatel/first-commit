<script lang="ts">
  import * as Button from '@first-commit/components/button'
  import * as Heading from '@first-commit/components/heading'
  import * as Inline from '@first-commit/components/inline'
  import * as Stack from '@first-commit/components/stack'
  import * as Text from '@first-commit/components/text'

  import { findCollection } from '../../data/catalog'
  import { player } from '../../lib/app'
  import PlayButton from './PlayButton.svelte'
  import TrackItem from './TrackItem.svelte'

  /**
   * What plays next: the tracks added by hand, then the rest of the list.
   * Shown by the queue and the now playing view, so the ids of its headings
   * take a prefix.
   */
  interface Props {
    /** Prefix of the heading ids, unique in the page. */
    prefix: string
    /** Level of the headings, under the heading of the view. */
    level?: 2 | 3
  }

  let { prefix, level = 3 }: Props = $props()

  const from = $derived(findCollection(player.source ?? ''))
  const indexOf = (id: string) =>
    player.tracks.findIndex((track) => track.id === id)
</script>

{#if player.queued.length > 0}
  <Stack.Root
    as="section"
    gap="xs"
    aria-labelledby="{prefix}-manual"
  >
    <Inline.Root
      justify="between"
      wrap={false}
    >
      <Heading.Root
        id="{prefix}-manual"
        {level}
        size="xs"
        >Next in queue</Heading.Root
      >
      <Button.Root
        variant="ghost"
        tone="neutral"
        size="sm"
        onclick={() => player.clearQueue()}
        >Clear</Button.Root
      >
    </Inline.Root>
    <Stack.Root
      as="ol"
      gap="none"
    >
      {#each player.queued as track, position (`${track.id}-${position}`)}
        <TrackItem {track} />
      {/each}
    </Stack.Root>
  </Stack.Root>
{/if}

<Stack.Root
  as="section"
  gap="xs"
  aria-labelledby="{prefix}-next"
>
  <Heading.Root
    id="{prefix}-next"
    {level}
    size="xs"
    >Next from {from?.title ?? 'the list'}</Heading.Root
  >
  {#if player.upNext.length === 0}
    <Text.Root
      variant="body-sm"
      tone="muted"
      >Nothing next. Turn on repeat to start the list over.</Text.Root
    >
  {:else}
    <Stack.Root
      as="ol"
      gap="none"
    >
      {#each player.upNext as track (track.id)}
        <TrackItem {track}>
          {#snippet actions()}
            <PlayButton
              tracks={player.tracks}
              index={indexOf(track.id)}
              source={player.source}
              label="Play {track.title}"
              variant="ghost"
              tone="neutral"
              size="sm"
            />
          {/snippet}
        </TrackItem>
      {/each}
    </Stack.Root>
  {/if}
</Stack.Root>
