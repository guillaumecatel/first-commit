<script lang="ts">
  import * as Button from '@first-commit/components/button'
  import * as Drawer from '@first-commit/components/drawer'
  import * as Heading from '@first-commit/components/heading'
  import * as Inline from '@first-commit/components/inline'
  import * as Stack from '@first-commit/components/stack'
  import * as Text from '@first-commit/components/text'
  import XIcon from '@lucide/svelte/icons/x'

  import { findCollection } from '../../data/catalog'
  import { player, ui } from '../../lib/app'
  import PlayButton from './PlayButton.svelte'
  import TrackItem from './TrackItem.svelte'

  /** The queue: the track playing, the tracks added by hand, then the list. */
  const from = $derived(findCollection(player.source ?? ''))
  const indexOf = (id: string) =>
    player.tracks.findIndex((track) => track.id === id)
</script>

<Drawer.Root
  bind:open={() => ui.queueOpen, (open) => (ui.queueOpen = open)}
  swipeDirection="end"
>
  <!-- No portal: the player bar is kept from page to page, while the client
       router swaps the body a portal would render into. -->
  <Drawer.Backdrop />
  <Drawer.Positioner>
    <Drawer.Content>
      <Drawer.Title>Queue</Drawer.Title>
      <Drawer.Description>
        {player.shuffle ? 'Playing shuffled.' : 'Playing in order.'}
      </Drawer.Description>

      <Stack.Root
        as="section"
        gap="xs"
        aria-labelledby="queue-now"
      >
        <Heading.Root
          id="queue-now"
          level={3}
          size="xs"
          >Now playing</Heading.Root
        >
        {#if player.current}
          <Stack.Root as="ul">
            <TrackItem
              track={player.current}
              current
            />
          </Stack.Root>
        {/if}
      </Stack.Root>

      {#if player.queued.length > 0}
        <Stack.Root
          as="section"
          gap="xs"
          aria-labelledby="queue-manual"
        >
          <Inline.Root
            justify="between"
            wrap={false}
          >
            <Heading.Root
              id="queue-manual"
              level={3}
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
        aria-labelledby="queue-next"
      >
        <Heading.Root
          id="queue-next"
          level={3}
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

      <Drawer.CloseTrigger aria-label="Close"><XIcon /></Drawer.CloseTrigger>
    </Drawer.Content>
  </Drawer.Positioner>
</Drawer.Root>
