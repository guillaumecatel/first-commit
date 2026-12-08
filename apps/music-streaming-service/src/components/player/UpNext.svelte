<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Section from '@first-commit/svelte/components/section'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Stack from '@first-commit/svelte/layout/stack'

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
  <Section.Root aria-labelledby="{prefix}-manual">
    <Section.Header>
      <Section.Title
        id="{prefix}-manual"
        as="h{level}"
        size="xs"
        >Next in queue</Section.Title
      >
      <Section.Actions>
        <Button.Root
          variant="ghost"
          tone="neutral"
          size="sm"
          onclick={() => player.clearQueue()}
          >Clear</Button.Root
        >
      </Section.Actions>
    </Section.Header>
    <Section.Content as="ol">
      {#each player.queued as track, position (`${track.id}-${position}`)}
        <TrackItem {track} />
      {/each}
    </Section.Content>
  </Section.Root>
{/if}

<Section.Root aria-labelledby="{prefix}-next">
  <Section.Header>
    <Section.Title
      id="{prefix}-next"
      as="h{level}"
      size="xs"
      >Next from {from?.title ?? 'the list'}</Section.Title
    >
  </Section.Header>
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
</Section.Root>
