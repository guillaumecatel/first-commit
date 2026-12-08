<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import * as Button from '@first-commit/svelte/components/button'
  import * as Drawer from '@first-commit/svelte/components/drawer'
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Icon from '@first-commit/svelte/components/icon'
  import * as Image from '@first-commit/svelte/components/image'
  import * as Item from '@first-commit/svelte/components/item'
  import * as MediaPlayer from '@first-commit/svelte/components/media-player'
  import * as Slider from '@first-commit/svelte/components/slider'
  import * as Swap from '@first-commit/svelte/components/swap'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Toggle from '@first-commit/svelte/components/toggle'
  import * as Box from '@first-commit/svelte/layout/box'
  import * as Container from '@first-commit/svelte/layout/container'
  import * as Grid from '@first-commit/svelte/layout/grid'
  import * as Inline from '@first-commit/svelte/layout/inline'
  import * as Show from '@first-commit/svelte/layout/show'
  import * as Stack from '@first-commit/svelte/layout/stack'
  import ChevronDownIcon from '@lucide/svelte/icons/chevron-down'
  import ChevronUpIcon from '@lucide/svelte/icons/chevron-up'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import RepeatIcon from '@lucide/svelte/icons/repeat'
  import Repeat1Icon from '@lucide/svelte/icons/repeat-1'
  import ShuffleIcon from '@lucide/svelte/icons/shuffle'
  import SkipBackIcon from '@lucide/svelte/icons/skip-back'
  import SkipForwardIcon from '@lucide/svelte/icons/skip-forward'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'

  import { player } from '#/lib/app'
  import type { Queue, QueueTrack } from '#/lib/queue/types'
  import { m } from '#/messages/messages'
  import { deLocalizeHref, localizeHref } from '#/messages/runtime'

  /**
   * The player of the app, in the footer of the layout: a bar, which opens
   * in full in a drawer over the whole viewport (`expanded`), the page of
   * the track playing (`/track/:id`). A click on the bar or a swipe up from
   * it opens it and goes to that page; a swipe down, Escape or the close
   * button closes it and comes back. The layout keeps it from page to page
   * (`transition:persist`), so the audio plays on.
   *
   * The design system `MediaPlayer` plays the audio; the controls are the app's, built from the design
   * system buttons, toggles and sliders. The drawer stays out of the player,
   * whose root is a container (`fixed` would stop at it).
   */
  interface Props {
    /** Opened in full: the page is the one of a track. */
    expanded?: boolean
    /** The queue of the page of a track, loaded when nothing plays. */
    initial?: Queue
  }

  let { expanded = false, initial }: Props = $props()

  type Key =
    | 'open'
    | 'close'
    | 'previous'
    | 'next'
    | 'shuffle'
    | 'now_playing'
    | 'up_next'
    | 'nothing_next'
    | 'repeat_off'
    | 'repeat_all'
    | 'repeat_one'
  const t = (key: Key) => m[`examples.music-streaming-app.player.${key}`]()

  /** Labels of the controls of the design system player. */
  const labels = (): MediaPlayer.MediaPlayerTranslations => ({
    play: m['examples.music-streaming-app.player.controls.play'](),
    pause: m['examples.music-streaming-app.player.controls.pause'](),
    seekBackward: (seconds) =>
      m['examples.music-streaming-app.player.controls.seek_backward']({
        seconds,
      }),
    seekForward: (seconds) =>
      m['examples.music-streaming-app.player.controls.seek_forward']({
        seconds,
      }),
    seek: m['examples.music-streaming-app.player.controls.seek'](),
    timeText: (current, duration) =>
      m['examples.music-streaming-app.player.controls.time_text']({
        current,
        duration,
      }),
    volume: m['examples.music-streaming-app.player.controls.volume'](),
    mute: m['examples.music-streaming-app.player.controls.mute'](),
    captions: m['examples.music-streaming-app.player.controls.captions'](),
    playbackRate:
      m['examples.music-streaming-app.player.controls.playback_rate'](),
    enterFullscreen:
      m['examples.music-streaming-app.player.controls.enter_fullscreen'](),
    exitFullscreen:
      m['examples.music-streaming-app.player.controls.exit_fullscreen'](),
    enterPip: m['examples.music-streaming-app.player.controls.enter_pip'](),
    exitPip: m['examples.music-streaming-app.player.controls.exit_pip'](),
  })

  // The server renders the track of the page; the browser loads its queue
  // into the player (shared by every request on the server, so filled only
  // here), unless something already plays.
  const track = $derived<QueueTrack | undefined>(
    player.current ?? initial?.tracks[initial.index],
  )
  $effect(() => {
    if (initial && !player.current) {
      player.load(initial.tracks, {
        index: initial.index,
        source: initial.source,
      })
    }
  })

  const time = MediaPlayer.formatTime

  /** Opened in full: the prop on the server, the URL once in the browser. */
  let opened = $state(expanded)
  let openButton = $state<HTMLButtonElement | null>(null)
  let closeButton = $state<HTMLButtonElement | null>(null)

  /**
   * Opened over a page of the app, the page stays: the URL of the track
   * goes in a history entry of its own, out of the client router, which
   * would swap the page (and replay the drawer's animation, the island
   * moving to the new page). The router ignores the history entries
   * without state: the page's entry lends its state (`under`) until the
   * router leaves the page, so back and forward between the two entries
   * only close and open the drawer.
   */
  let over = false
  /** The client router's state of the page under the drawer. */
  let under: unknown = null

  const trackHref = (id: number) => localizeHref(`/track/${id}`)
  const isTrackPage = (pathname: string) =>
    /^\/track\/\d+$/.test(deLocalizeHref(pathname))

  $effect(() => {
    const sync = () => {
      over = false
      under = null
      opened = isTrackPage(location.pathname)
    }
    const pop = (event: PopStateEvent) => {
      if (event.state !== null || under === null) return
      if (isTrackPage(location.pathname)) {
        // Forward, to the drawer.
        over = true
        opened = true
      } else {
        // Back to the page.
        over = false
        opened = false
      }
    }
    // Leaving the page for another, the router has saved its scroll in its
    // entry: the entry gets the rest of its state back.
    const restore = () => {
      if (under === null || over || history.state?.index !== undefined) return
      history.replaceState({ ...(under as object), ...history.state }, '')
    }
    sync()
    document.addEventListener('astro:page-load', sync)
    document.addEventListener('astro:before-preparation', restore)
    addEventListener('popstate', pop)
    return () => {
      document.removeEventListener('astro:page-load', sync)
      document.removeEventListener('astro:before-preparation', restore)
      removeEventListener('popstate', pop)
    }
  })

  // Opened, the URL of the page of a track follows the track playing.
  $effect(() => {
    if (!opened || !track || !isTrackPage(location.pathname)) return
    const href = trackHref(track.trackId)
    if (location.pathname !== href) {
      history.replaceState(history.state, '', href)
    }
  })

  const open = () => {
    if (!track || opened) return
    opened = true
    over = true
    // Already lent when opened again from the same page.
    if (history.state !== null) under = history.state
    history.replaceState(null, '')
    history.pushState(null, '', trackHref(track.trackId))
  }

  // Over a page, back to it; on the page of a track, to the home page.
  const close = () => {
    if (!opened) return
    opened = false
    if (over) history.back()
    else navigate(localizeHref('/'))
  }

  /**
   * A click on the bar opens it, unless it hit one of its controls or ended
   * a text selection.
   */
  const openFromBar = (event: MouseEvent) => {
    const target = event.target
    if (!(target instanceof Element)) return
    // An Ark part (a slider…), but the swipe area wrapping the bar.
    const control =
      'a, button, input, label, [data-scope]:not([data-scope="drawer"])'
    if (target.closest(control)) return
    if (getSelection()?.isCollapsed === false) return
    open()
  }

  /** A swipe on a slider of the bar seeks, it does not open the drawer. */
  const keepSwipe = {
    onpointerdown: (event: Event) => event.stopPropagation(),
    ontouchstart: (event: Event) => event.stopPropagation(),
  }

  /** The track ended: the next one plays, but at the end of the list. */
  const handleEnded = () => {
    player.playing = true
    player.ended()
  }

  /** Plays a track of the list, from the list. */
  const playFromList = (item: QueueTrack) =>
    player.play(player.tracks, {
      index: player.tracks.indexOf(item),
      source: player.source,
    })

  const repeatLabel = $derived(t(`repeat_${player.repeat}`))
</script>

<!-- Shuffle, previous, play, next, repeat. -->
{#snippet controls(size: 'md' | 'lg')}
  <Inline.Root
    gap="xs"
    justify="center"
    wrap={false}
  >
    <Toggle.Root
      size="sm"
      bind:pressed={
        () => player.shuffle,
        (on) => (player.shuffle = on ?? false)
      }
      aria-label={t('shuffle')}
      ><ShuffleIcon /></Toggle.Root
    >
    {@render previous()}
    {@render play(size)}
    {@render next()}
    <Button.Root
      variant={player.repeat === 'off' ? 'ghost' : 'subtle'}
      tone="neutral"
      size="sm"
      iconOnly
      aria-label={repeatLabel}
      onclick={() => player.cycleRepeat()}
    >
      <Swap.Root
        swap={player.repeat === 'one'}
        effect="flip"
      >
        <Swap.Indicator type="on"><Repeat1Icon /></Swap.Indicator>
        <Swap.Indicator type="off"><RepeatIcon /></Swap.Indicator>
      </Swap.Root>
    </Button.Root>
  </Inline.Root>
{/snippet}

{#snippet play(size: 'md' | 'lg')}
  <Button.Root
    {size}
    iconOnly
    aria-label={player.playing
      ? m['examples.music-streaming-app.player.controls.pause']()
      : m['examples.music-streaming-app.player.controls.play']()}
    onclick={() => player.toggle()}
  >
    {#if player.playing}
      <PauseIcon fill="currentColor" />
    {:else}
      <PlayIcon fill="currentColor" />
    {/if}
  </Button.Root>
{/snippet}

{#snippet previous()}
  <Button.Root
    variant="ghost"
    tone="neutral"
    size="sm"
    iconOnly
    aria-label={t('previous')}
    onclick={() => player.previous()}
  >
    <Icon.Root mirror><SkipBackIcon /></Icon.Root>
  </Button.Root>
{/snippet}

{#snippet next()}
  <Button.Root
    variant="ghost"
    tone="neutral"
    size="sm"
    iconOnly
    aria-label={t('next')}
    onclick={() => player.next()}
  >
    <Icon.Root mirror><SkipForwardIcon /></Icon.Root>
  </Button.Root>
{/snippet}

<!-- The times, either side of the seek bar, which tells them to assistive
     technologies. -->
{#snippet progress()}
  <Inline.Root
    gap="sm"
    wrap={false}
    {...keepSwipe}
  >
    <Text.Root
      as="span"
      variant="code-sm"
      tone="subtle"
      numeric
      aria-hidden="true"
      >{time(player.elapsed)}</Text.Root
    >
    <Slider.Root
      size="sm"
      value={[player.elapsed]}
      max={Math.max(player.duration, 1)}
      aria-label={[m['examples.music-streaming-app.player.controls.seek']()]}
      getAriaValueText={(details) =>
        m['examples.music-streaming-app.player.controls.time_text']({
          current: time(details.value),
          duration: time(player.duration),
        })}
      onValueChange={(details) => player.seek(details.value[0] ?? 0)}
    >
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
        </Slider.Track>
        <Slider.Thumb index={0}>
          <Slider.HiddenInput />
        </Slider.Thumb>
      </Slider.Control>
    </Slider.Root>
    <Text.Root
      as="span"
      variant="code-sm"
      tone="subtle"
      numeric
      aria-hidden="true"
      >{time(player.duration)}</Text.Root
    >
  </Inline.Root>
{/snippet}

<!-- Mute, and the volume (0 while muted): the player's own, a compact bar
     of a fixed width. -->
{#snippet volume()}
  <Inline.Root
    gap="2xs"
    wrap={false}
    {...keepSwipe}
  >
    <MediaPlayer.MuteTrigger>
      {#snippet children({ muted })}
        {#if muted}
          <VolumeXIcon />
        {:else}
          <Volume2Icon />
        {/if}
      {/snippet}
    </MediaPlayer.MuteTrigger>
    <MediaPlayer.Volume />
  </Inline.Root>
{/snippet}

{#snippet current(item: QueueTrack)}
  <Item.Root>
    <Item.Media>
      <Image.Root
        src={item.thumbnail}
        alt=""
        size="md"
        bordered
      />
    </Item.Media>
    <Item.Content>
      <Item.Title>{item.title}</Item.Title>
      <Item.Description>{item.artist}</Item.Description>
    </Item.Content>
  </Item.Root>
{/snippet}

{#snippet openTrigger()}
  <Button.Root
    bind:ref={openButton}
    variant="ghost"
    tone="neutral"
    size="sm"
    iconOnly
    aria-label={t('open')}
    onclick={open}
  >
    <ChevronUpIcon />
  </Button.Root>
{/snippet}

<!-- Mute, and the volume (0 while muted), across the opened player: out
     of the design system player, the drawer drives the shared state. -->
{#snippet fullVolume()}
  <Inline.Root
    gap="sm"
    wrap={false}
    {...keepSwipe}
  >
    <Toggle.Root
      size="sm"
      bind:pressed={
        () => player.muted,
        (muted) => (player.muted = muted ?? false)
      }
      aria-label={m['examples.music-streaming-app.player.controls.mute']()}
    >
      {#if player.muted}
        <VolumeXIcon />
      {:else}
        <Volume2Icon />
      {/if}
    </Toggle.Root>
    <Slider.Root
      size="sm"
      value={[player.muted ? 0 : player.volume]}
      max={1}
      step={0.01}
      aria-label={[m['examples.music-streaming-app.player.controls.volume']()]}
      onValueChange={(details) => {
        player.volume = details.value[0] ?? 0
        player.muted = false
      }}
    >
      <Slider.Control>
        <Slider.Track>
          <Slider.Range />
        </Slider.Track>
        <Slider.Thumb index={0}>
          <Slider.HiddenInput />
        </Slider.Thumb>
      </Slider.Control>
    </Slider.Root>
  </Inline.Root>
{/snippet}

{#if track}
  <Drawer.Root
    size="full"
    open={opened}
    onOpenChange={(details) => (details.open ? open() : close())}
    lazyMount
    unmountOnExit
    initialFocusEl={() => closeButton}
    finalFocusEl={() => openButton}
  >
    <MediaPlayer.Root
      variant="minimal"
      aria-label={t('now_playing')}
      translations={labels()}
      shortcuts={false}
      bind:paused={
        () => !player.playing,
        (paused) => (player.playing = !paused)
      }
      bind:currentTime={() => player.elapsed, (time) => (player.elapsed = time)}
      bind:volume={() => player.volume, (volume) => (player.volume = volume)}
      bind:muted={() => player.muted, (muted) => (player.muted = muted)}
    >
      <!-- Stays mounted when the view changes: the audio plays on. A new
           track starts by itself while the player plays. -->
      <MediaPlayer.Audio
        src={track.src}
        autoplay={player.playing}
        onended={handleEnded}
      />

      <!-- Wide screens: the track, the controls over the progress, then
           open and the volume. Small screens: the track and the essential
           controls over the progress. A click on the bar or a swipe up
           from it opens it. -->
      <Drawer.SwipeArea>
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
              {@render current(track)}
              <Stack.Root gap="2xs">
                {@render controls('md')}
                {@render progress()}
              </Stack.Root>
              <Inline.Root
                justify="end"
                gap="lg"
                wrap={false}
              >
                {@render volume()}
                {@render openTrigger()}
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
                <Box.Root grow>{@render current(track)}</Box.Root>
                <Inline.Root
                  gap="xs"
                  wrap={false}
                >
                  {@render previous()}
                  {@render play('md')}
                  {@render next()}
                  {@render openTrigger()}
                </Inline.Root>
              </Inline.Root>
              {@render progress()}
            </Stack.Root>
          </Show.Root>
        </Box.Root>
      </Drawer.SwipeArea>
    </MediaPlayer.Root>

    <!-- Opened: the page of the track. A swipe down closes it. -->
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content aria-label={t('now_playing')}>
        <Drawer.Grabber>
          <Drawer.GrabberIndicator />
        </Drawer.Grabber>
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
                  onclick={close}
                >
                  <ChevronDownIcon />
                </Button.Root>
                <Text.Root
                  variant="label-md"
                  tone="muted"
                  >{t('now_playing')}</Text.Root
                >
              </Inline.Root>

              <!-- The cover, then what plays and its controls, then what
                   comes next: side by side as the screen widens. -->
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
                    <Text.Root tone="muted"
                      >{track.artist} · {track.album}</Text.Root
                    >
                  </Stack.Root>
                  {@render progress()}
                  {@render controls('lg')}
                  {@render fullVolume()}
                </Stack.Root>

                <Stack.Root
                  as="section"
                  gap="md"
                  aria-labelledby="up-next"
                >
                  <Heading.Root
                    id="up-next"
                    level={2}
                    size="md"
                    >{t('up_next')}</Heading.Root
                  >
                  {#if player.upNext.length > 0}
                    <Stack.Root
                      as="ol"
                      gap="2xs"
                    >
                      {#each player.upNext as item (item.id)}
                        <Item.Root
                          as="li"
                          padding="sm"
                        >
                          <Item.Media>
                            <Image.Root
                              src={item.thumbnail}
                              alt=""
                              size="sm"
                              loading="lazy"
                            />
                          </Item.Media>
                          <Item.Content>
                            <Item.Title>{item.title}</Item.Title>
                            <Item.Description>{item.artist}</Item.Description>
                          </Item.Content>
                          <Item.Actions>
                            <Button.Root
                              variant="ghost"
                              tone="neutral"
                              iconOnly
                              aria-label={m[
                                'examples.music-streaming-app.home.play'
                              ]({ title: item.title })}
                              onclick={() => playFromList(item)}
                            >
                              <PlayIcon />
                            </Button.Root>
                          </Item.Actions>
                        </Item.Root>
                      {/each}
                    </Stack.Root>
                  {:else}
                    <Text.Root tone="muted">{t('nothing_next')}</Text.Root>
                  {/if}
                </Stack.Root>
              </Grid.Root>
            </Stack.Root>
          </Box.Root>
        </Container.Root>
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
{/if}
