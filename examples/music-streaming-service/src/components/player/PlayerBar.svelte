<script lang="ts">
  import * as Box from '@first-commit/svelte/layout/box'
  import * as Grid from '@first-commit/svelte/layout/grid'
  import * as Inline from '@first-commit/svelte/layout/inline'
  import * as Show from '@first-commit/svelte/layout/show'
  import * as Stack from '@first-commit/svelte/layout/stack'

  import type { QueueTrack } from '#/lib/queue/types'
  import BarVolume from './BarVolume.svelte'
  import Controls from './Controls.svelte'
  import NextButton from './NextButton.svelte'
  import OpenButton from './OpenButton.svelte'
  import PlayButton from './PlayButton.svelte'
  import PreviousButton from './PreviousButton.svelte'
  import SeekBar from './SeekBar.svelte'
  import TrackSummary from './TrackSummary.svelte'

  /**
   * The player bar, in the footer. Wide screens: the track, the controls
   * over the seek bar, then the volume and open. Small screens: the track
   * and the essential controls over the seek bar. A click on the bar opens
   * the player, unless it hit one of its controls. Inside `MediaPlayer.Root`.
   */
  interface Props {
    track: QueueTrack
    /** The open button, which gets the focus back on close. */
    openButton?: HTMLButtonElement | null
    onopen: () => void
  }

  let { track, openButton = $bindable(null), onopen }: Props = $props()

  /** Unless the click hit a control or ended a text selection. */
  const openFromBar = (event: MouseEvent) => {
    const target = event.target
    if (!(target instanceof Element)) return
    // An Ark part (a slider…), but the swipe area wrapping the bar.
    const control =
      'a, button, input, label, [data-scope]:not([data-scope="drawer"])'
    if (target.closest(control)) return
    if (getSelection()?.isCollapsed === false) return
    onopen()
  }
</script>

<Box.Root
  surface="default"
  border="top"
  paddingX="lg"
  paddingY="lg"
  style="cursor: pointer"
  onclick={openFromBar}
>
  <Show.Root above="md">
    <Grid.Root
      columns={3}
      gap="lg"
    >
      <TrackSummary {track} />
      <Stack.Root gap="2xs">
        <Controls />
        <SeekBar />
      </Stack.Root>
      <Inline.Root
        justify="end"
        gap="lg"
        wrap={false}
      >
        <BarVolume />
        <OpenButton
          bind:ref={openButton}
          onclick={onopen}
        />
      </Inline.Root>
    </Grid.Root>
  </Show.Root>
  <Show.Root below="md">
    <Stack.Root gap="2xs">
      <Inline.Root
        justify="between"
        wrap={false}
      >
        <!-- Shrinks for the controls: a long title is truncated. -->
        <Box.Root grow><TrackSummary {track} /></Box.Root>
        <Inline.Root
          gap="xs"
          wrap={false}
        >
          <PreviousButton />
          <PlayButton />
          <NextButton />
          <OpenButton onclick={onopen} />
        </Inline.Root>
      </Inline.Root>
      <SeekBar />
    </Stack.Root>
  </Show.Root>
</Box.Root>
