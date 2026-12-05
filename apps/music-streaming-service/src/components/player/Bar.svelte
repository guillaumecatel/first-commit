<script lang="ts">
  import * as Box from '@first-commit/components/box'
  import * as Grid from '@first-commit/components/grid'
  import * as Inline from '@first-commit/components/inline'
  import * as Show from '@first-commit/components/show'
  import * as Stack from '@first-commit/components/stack'

  import Current from './Current.svelte'
  import NextButton from './NextButton.svelte'
  import PlayButton from './PlayButton.svelte'
  import PreviousButton from './PreviousButton.svelte'
  import Progress from './Progress.svelte'
  import QueueToggle from './QueueToggle.svelte'
  import RepeatButton from './RepeatButton.svelte'
  import ShuffleToggle from './ShuffleToggle.svelte'
  import Volume from './Volume.svelte'
</script>

<!--
  Now playing bar. Wide screens: the track, the controls over the progress,
  then the queue and the volume. Small screens: the track and the essential
  controls over the progress. Show renders both in CSS only.
-->
<Box.Root
  as="section"
  aria-label="Now playing"
  surface="default"
  border="top"
  paddingX="lg"
  paddingY="sm"
>
  <Show.Root above="md">
    <Grid.Root
      columns={3}
      gap="lg"
    >
      <Current />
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
        <Inline.Root justify="end">
          <QueueToggle />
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
          <QueueToggle />
        </Inline.Root>
      </Inline.Root>
      <Progress />
    </Stack.Root>
  </Show.Root>
</Box.Root>
