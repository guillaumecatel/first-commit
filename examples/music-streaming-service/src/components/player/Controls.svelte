<script lang="ts">
  import * as Inline from '@first-commit/svelte/layout/inline'

  import NextButton from './NextButton.svelte'
  import PlayButton from './PlayButton.svelte'
  import PreviousButton from './PreviousButton.svelte'
  import RepeatButton from './RepeatButton.svelte'
  import ShuffleToggle from './ShuffleToggle.svelte'

  /** Shuffle, previous, play, next, repeat. */
  interface Props {
    /** Size of the play button. */
    size?: 'md' | 'lg'
  }

  let { size = 'md' }: Props = $props()
</script>

<Inline.Root
  gap="xs"
  justify="center"
  wrap={false}
>
  <ShuffleToggle />
  <PreviousButton />
  <PlayButton {size} />
  <NextButton />
  <RepeatButton />
</Inline.Root>
