<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Image from '@first-commit/svelte/components/image'
  import * as Link from '@first-commit/svelte/components/link'
  import * as MediaPlayer from '@first-commit/svelte/components/media-player'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Box from '@first-commit/svelte/layout/box'
  import * as Container from '@first-commit/svelte/layout/container'
  import * as Grid from '@first-commit/svelte/layout/grid'
  import * as Inline from '@first-commit/svelte/layout/inline'
  import * as Stack from '@first-commit/svelte/layout/stack'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { navigateFromPlayer } from '#/lib/player/track-route'
  import type { Track } from '#/lib/stores/player'
  import { player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  /**
   * The player opened in full: the page of its track (`/track/:id`). Used
   * twice by `PlayerBar`, in the same drawer: opened from the bar (the URL
   * replaced in the browser), and rendered by the server when the address
   * is loaded (shared, reloaded). Inside `Player` (`MediaPlayer.Root`).
   */
  interface Props {
    track: Track
    /** Its close button, for the drawer to focus it. */
    closeButton?: HTMLButtonElement | null
    onclose: () => void
  }

  let { track, closeButton = $bindable(null), onclose }: Props = $props()

  const t = (key: 'close' | 'now_playing') =>
    m[`examples.music-streaming-app.player.${key}`]()
</script>

<Container.Root width="2xl">
  <Box.Root paddingY="lg">
    <Stack.Root gap="xl">
      <Inline.Root
        justify="between"
        wrap={false}
      >
        <Button.Root
          bind:ref={closeButton}
          variant="ghost"
          tone="neutral"
          iconOnly
          aria-label={t('close')}
          onclick={onclose}
        >
          <ChevronDownIcon />
        </Button.Root>
        <Text.Root
          variant="label-md"
          tone="muted"
        >
          {t('now_playing')}
        </Text.Root>
      </Inline.Root>

      <Grid.Root
        columns={{ base: 1, md: 2 }}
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
            >
              {track.title}
            </Heading.Root>
            <Text.Root tone="muted">
              {#if track.artistId}
                {@const href = localizeHref(`/artist/${track.artistId}`)}
                <Link.Root
                  {href}
                  tone="muted"
                  underline="hover"
                  onclick={(event) => {
                    event.preventDefault()
                    navigateFromPlayer(href)
                  }}
                >
                  {track.description}
                </Link.Root>
              {:else}
                {track.description}
              {/if}
            </Text.Root>
          </Stack.Root>
          <MediaPlayer.Controls>
            <MediaPlayer.Time />
            <MediaPlayer.Seek />
            <MediaPlayer.Time type="remaining" />
          </MediaPlayer.Controls>
          <Inline.Root>
            <Button.Root
              size="lg"
              iconOnly
              aria-label={$player.playing
                ? m['examples.music-streaming-app.player.controls.pause']()
                : m['examples.music-streaming-app.player.controls.play']()}
              onclick={togglePlaying}
            >
              {#if $player.playing}
                <PauseIcon fill="currentColor" />
              {:else}
                <PlayIcon fill="currentColor" />
              {/if}
            </Button.Root>
          </Inline.Root>
        </Stack.Root>
      </Grid.Root>
    </Stack.Root>
  </Box.Root>
</Container.Root>
