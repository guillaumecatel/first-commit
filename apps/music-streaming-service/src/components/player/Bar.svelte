<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import * as Box from '@first-commit/components/box'
  import * as Grid from '@first-commit/components/grid'
  import * as Inline from '@first-commit/components/inline'
  import { Progress } from '@first-commit/components/patterns/audio-player'
  import * as Show from '@first-commit/components/show'
  import * as Stack from '@first-commit/components/stack'
  import { trackHref } from '../../data/catalog'
  import { player } from '../../lib/app'
  import Current from './Current.svelte'
  import NextButton from './NextButton.svelte'
  import OpenButton from './OpenButton.svelte'
  import PlayButton from './PlayButton.svelte'
  import PreviousButton from './PreviousButton.svelte'
  import QueueToggle from './QueueToggle.svelte'
  import RepeatButton from './RepeatButton.svelte'
  import ShuffleToggle from './ShuffleToggle.svelte'
  import Volume from './Volume.svelte'

  /**
   * A click on the bar opens the page of the track playing, unless it hit
   * one of its controls (a link, a button, a slider) or ended a text
   * selection. The open button keeps it reachable with the keyboard.
   */
  function open(event: MouseEvent) {
    const target = event.target
    if (!player.current) return
    if (
      target instanceof Element &&
      target.closest('a, button, input, label, [data-scope]')
    )
      return
    if (getSelection()?.isCollapsed === false) return
    const href = trackHref(player.current.id)
    if (location.pathname !== href) navigate(href)
  }
</script>

<!--
  Now playing bar. Wide screens: the track, the controls over the progress,
  then the queue, the track page and the volume. Small screens: the
  track and the essential controls over the progress; the queue is on the
  track page. Show renders both in CSS only. A click on the bar opens the
  page of the track playing.
-->
<Box.Root
  as="section"
  aria-label="Now playing"
  surface="default"
  border="top"
  paddingX="lg"
  paddingY="sm"
  style={player.current ? 'cursor: pointer' : undefined}
  onclick={open}
>
  <Show.Root above="md">
    <Grid.Root
      columns={3}
      gap="lg"
    >
      <Current animate />
      <Stack.Root gap="2xs">
        <Inline.Root
          gap="xs"
          justify="center"
          wrap={false}
        >
          <ShuffleToggle />
          <PreviousButton />
          <PlayButton pauseLabel="Pause" />
          <NextButton />
          <RepeatButton />
        </Inline.Root>
        <Progress />
      </Stack.Root>
      <Stack.Root gap="2xs">
        <Inline.Root
          gap="2xs"
          justify="end"
          wrap={false}
        >
          <QueueToggle />
          <OpenButton />
        </Inline.Root>
        <Volume />
      </Stack.Root>
    </Grid.Root>
  </Show.Root>
  <Show.Root below="md">
    <Stack.Root gap="2xs">
      <Inline.Root
        justify="between"
        wrap={false}
      >
        <Current />
        <Inline.Root
          gap="xs"
          wrap={false}
        >
          <PreviousButton />
          <PlayButton pauseLabel="Pause" />
          <NextButton />
          <OpenButton />
        </Inline.Root>
      </Inline.Root>
      <Progress />
    </Stack.Root>
  </Show.Root>
</Box.Root>
