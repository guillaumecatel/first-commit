<script lang="ts">
  import * as Drawer from '@first-commit/svelte/components/drawer'
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Stack from '@first-commit/svelte/layout/stack'
  import XIcon from '@lucide/svelte/icons/x'

  import { player, ui } from '../../lib/app'
  import TrackItem from './TrackItem.svelte'
  import UpNext from './UpNext.svelte'

  /** The queue: the track playing, the tracks added by hand, then the list. */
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

      <UpNext prefix="queue" />

      <Drawer.CloseTrigger aria-label="Close"><XIcon /></Drawer.CloseTrigger>
    </Drawer.Content>
  </Drawer.Positioner>
</Drawer.Root>
