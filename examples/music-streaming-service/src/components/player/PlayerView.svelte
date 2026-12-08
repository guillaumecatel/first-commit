<script lang="ts">
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Image from '@first-commit/svelte/components/image'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Box from '@first-commit/svelte/layout/box'
  import * as Container from '@first-commit/svelte/layout/container'
  import * as Grid from '@first-commit/svelte/layout/grid'
  import * as Inline from '@first-commit/svelte/layout/inline'
  import * as Stack from '@first-commit/svelte/layout/stack'

  import type { QueueTrack } from '#/lib/queue/types'
  import CloseButton from './CloseButton.svelte'
  import Controls from './Controls.svelte'
  import { t } from './messages'
  import SeekBar from './SeekBar.svelte'
  import UpNext from './UpNext.svelte'
  import VolumeControl from './VolumeControl.svelte'

  /**
   * The player opened in full, the page of the track: the cover, then what
   * plays and its controls, then what comes next, side by side as the
   * screen widens.
   */
  interface Props {
    track: QueueTrack
    /** The close button, which takes the focus on open. */
    closeButton?: HTMLButtonElement | null
    onclose: () => void
  }

  let { track, closeButton = $bindable(null), onclose }: Props = $props()
</script>

<Container.Root width="2xl">
  <Box.Root paddingY="lg">
    <Stack.Root gap="xl">
      <Inline.Root
        justify="between"
        wrap={false}
      >
        <CloseButton
          bind:ref={closeButton}
          onclick={onclose}
        />
        <Text.Root
          variant="label-md"
          tone="muted"
          >{t('now_playing')}</Text.Root
        >
      </Inline.Root>

      <Grid.Root
        columns={{ base: 1, md: 2, xl: 3 }}
        gap="2xl"
      >
        <Image.Root
          src={track.cover}
          alt=""
          ratio="square"
          bordered
        />
        <Stack.Root gap="lg">
          <Stack.Root gap="2xs">
            <Heading.Root
              level={1}
              size="xl"
              >{track.title}</Heading.Root
            >
            <Text.Root tone="muted">{track.artist} · {track.album}</Text.Root>
          </Stack.Root>
          <SeekBar />
          <Controls size="lg" />
          <VolumeControl />
        </Stack.Root>
        <UpNext />
      </Grid.Root>
    </Stack.Root>
  </Box.Root>
</Container.Root>
