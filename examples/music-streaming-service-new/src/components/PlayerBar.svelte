<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Drawer from '@first-commit/svelte/components/drawer'
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Image from '@first-commit/svelte/components/image'
  import * as MediaPlayer from '@first-commit/svelte/components/media-player'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Box from '@first-commit/svelte/layout/box'
  import * as Container from '@first-commit/svelte/layout/container'
  import * as Grid from '@first-commit/svelte/layout/grid'
  import * as Inline from '@first-commit/svelte/layout/inline'
  import * as Show from '@first-commit/svelte/layout/show'
  import * as Stack from '@first-commit/svelte/layout/stack'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import ListMusicIcon from '@lucide/svelte/icons/list-music'
  import Maximize2Icon from '@lucide/svelte/icons/maximize-2'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'

  import Player from '#/components/Player.svelte'
  import PlayerQueue from '#/components/PlayerQueue.svelte'
  import { player, setExpanded, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  /**
   * The player, in the footer of the layout, once a play button was pressed:
   * a bar, which opens in full in a drawer over the whole viewport. A click
   * on the bar opens it, unless it hit one of its controls. The layout keeps
   * it from page to page (`transition:persist`), the audio with it.
   */

  const t = (key: 'open' | 'close' | 'now_playing' | 'queue') =>
    m[`examples.music-streaming-app.player.${key}`]()

  let bar = $state<HTMLElement | null>(null)
  let queueOpen = $state(false)
  let closeButton = $state<HTMLButtonElement | null>(null)

  /** The open button of the layout shown (the bar has two), to focus back. */
  const openButton = () =>
    [...(bar?.querySelectorAll<HTMLElement>('[data-player-open]') ?? [])].find(
      (button) => button.checkVisibility(),
    ) ?? null

  /** Unless the click hit a control or ended a text selection. */
  const openFromBar = (event: MouseEvent) => {
    const target = event.target
    if (!(target instanceof Element)) return
    // The sliders of the player and the Ark parts are controls too.
    if (
      target.closest('a, button, input, label, [role="slider"], [data-scope]')
    )
      return
    if (getSelection()?.isCollapsed === false) return
    setExpanded(true)
  }
</script>

{#snippet playIcon({ paused }: { paused: boolean })}
  {#if paused}
    <PlayIcon fill="currentColor" />
  {:else}
    <PauseIcon fill="currentColor" />
  {/if}
{/snippet}

{#snippet muteIcon({ muted }: { muted: boolean })}
  {#if muted}
    <VolumeXIcon />
  {:else}
    <Volume2Icon />
  {/if}
{/snippet}

{#snippet progress()}
  <MediaPlayer.Controls>
    <MediaPlayer.Time />
    <MediaPlayer.Seek />
    <MediaPlayer.Time type="remaining" />
  </MediaPlayer.Controls>
{/snippet}

{#snippet queueTrigger()}
  <Button.Root
    variant="ghost"
    tone="neutral"
    size="sm"
    iconOnly
    aria-label={t('queue')}
    aria-haspopup="dialog"
    aria-expanded={queueOpen}
    onclick={() => {
      queueOpen = true
    }}
  >
    <ListMusicIcon />
  </Button.Root>
{/snippet}

{#snippet openTrigger()}
  <Button.Root
    data-player-open
    variant="ghost"
    tone="neutral"
    size="sm"
    iconOnly
    aria-label={t('open')}
    onclick={() => setExpanded(true)}
  >
    <Maximize2Icon />
  </Button.Root>
{/snippet}

{#if $player.current}
  {@const track = $player.current}
  <Player {track}>
    <Drawer.Root
      size="full"
      open={$player.expanded}
      onOpenChange={(details) => setExpanded(details.open)}
      lazyMount
      unmountOnExit
      initialFocusEl={() => closeButton}
      finalFocusEl={openButton}
    >
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions: the open button opens it from the keyboard. -->
      <Box.Root
        bind:ref={bar}
        surface="default"
        border="top"
        paddingX="lg"
        paddingY="sm"
        style="cursor: pointer"
        onclick={openFromBar}
      >
        {#snippet header()}
          <MediaPlayer.Header>
            <MediaPlayer.Artwork src={track.cover} />
            <MediaPlayer.Info>
              <MediaPlayer.Title>{track.title}</MediaPlayer.Title>
              <MediaPlayer.Description>
                {track.description}
              </MediaPlayer.Description>
            </MediaPlayer.Info>
          </MediaPlayer.Header>
        {/snippet}

        <!-- Wide: the track, the controls over the progress, the volume. -->
        <Show.Root above="md">
          <Grid.Root
            columns={3}
            gap="lg"
          >
            {@render header()}
            <Stack.Root gap="none">
              <Inline.Root
                justify="center"
                wrap={false}
              >
                <MediaPlayer.PlayTrigger children={playIcon} />
              </Inline.Root>
              {@render progress()}
            </Stack.Root>
            <Inline.Root
              gap="xs"
              justify="end"
              wrap={false}
            >
              <MediaPlayer.Controls>
                <MediaPlayer.MuteTrigger children={muteIcon} />
                <MediaPlayer.Volume />
              </MediaPlayer.Controls>
              {@render queueTrigger()}
              {@render openTrigger()}
            </Inline.Root>
          </Grid.Root>
        </Show.Root>

        <!-- Narrow: the track and play over the progress; the volume is the device's. -->
        <Show.Root below="md">
          <Stack.Root gap="none">
            <Inline.Root
              justify="between"
              gap="md"
              wrap={false}
            >
              {@render header()}
              <Inline.Root
                gap="xs"
                wrap={false}
              >
                <MediaPlayer.PlayTrigger children={playIcon} />
                {@render queueTrigger()}
                {@render openTrigger()}
              </Inline.Root>
            </Inline.Root>
            {@render progress()}
          </Stack.Root>
        </Show.Root>
      </Box.Root>

      <PlayerQueue bind:open={queueOpen} />

      <!-- Opened: the track, over the whole viewport, sliding up. -->
      <Drawer.Backdrop />
      <Drawer.Positioner>
        <Drawer.Content aria-label={t('now_playing')}>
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
                    onclick={() => setExpanded(false)}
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
                      <Text.Root tone="muted">{track.description}</Text.Root>
                    </Stack.Root>
                    {@render progress()}
                    <Inline.Root>
                      <Button.Root
                        size="lg"
                        iconOnly
                        aria-label={$player.playing
                          ? m[
                              'examples.music-streaming-app.player.controls.pause'
                            ]()
                          : m[
                              'examples.music-streaming-app.player.controls.play'
                            ]()}
                        onclick={togglePlaying}
                      >
                        {@render playIcon({ paused: !$player.playing })}
                      </Button.Root>
                    </Inline.Root>
                  </Stack.Root>
                </Grid.Root>
              </Stack.Root>
            </Box.Root>
          </Container.Root>
        </Drawer.Content>
      </Drawer.Positioner>
    </Drawer.Root>
  </Player>
{/if}
