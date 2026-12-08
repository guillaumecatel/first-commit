<script lang="ts">
  import * as Drawer from '@first-commit/svelte/components/drawer'
  import * as MediaPlayer from '@first-commit/svelte/components/media-player'

  import { player } from '#/lib/app'
  import { TrackRoute } from '#/lib/player/track-route.svelte'
  import type { Queue, QueueTrack } from '#/lib/queue/types'
  import { mediaPlayerLabels, t } from './messages'
  import PlayerBar from './PlayerBar.svelte'
  import PlayerView from './PlayerView.svelte'

  /**
   * The player of the app, in the footer of the layout: a bar
   * (`PlayerBar`), which opens in full in a drawer over the whole viewport
   * (`PlayerView`), the page of the track playing (`/track/:id`, see
   * `TrackRoute`). The layout keeps it from page to page
   * (`transition:persist`), so the audio plays on.
   *
   * The design system `MediaPlayer` plays the audio; the controls are the
   * app's, built from the design system buttons, toggles and sliders. The
   * drawer stays out of the player, whose root is a container (`fixed`
   * would stop at it).
   */
  interface Props {
    /** Opened in full: the page is the one of a track. */
    expanded?: boolean
    /** The queue of the page of a track, loaded when nothing plays. */
    initial?: Queue
  }

  let { expanded = false, initial }: Props = $props()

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

  // svelte-ignore state_referenced_locally
  const route = new TrackRoute(expanded)
  $effect(() => route.listen())
  $effect(() => {
    if (track) route.follow(track.trackId)
  })

  let openButton = $state<HTMLButtonElement | null>(null)
  let closeButton = $state<HTMLButtonElement | null>(null)

  const open = () => {
    if (track) route.open(track.trackId)
  }
  const close = () => route.close()

  /** The track ended: the next one plays, but at the end of the list. */
  const handleEnded = () => {
    player.playing = true
    player.ended()
  }
</script>

{#if track}
  <Drawer.Root
    size="full"
    open={route.opened}
    onOpenChange={(details) => (details.open ? open() : close())}
    lazyMount
    unmountOnExit
    initialFocusEl={() => closeButton}
    finalFocusEl={() => openButton}
  >
    <MediaPlayer.Root
      variant="minimal"
      aria-label={t('now_playing')}
      translations={mediaPlayerLabels()}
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
      <!-- A swipe up from the bar opens it. -->
      <Drawer.SwipeArea>
        <PlayerBar
          {track}
          bind:openButton
          onopen={open}
        />
      </Drawer.SwipeArea>
    </MediaPlayer.Root>

    <!-- Opened: the page of the track. A swipe down closes it. -->
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content aria-label={t('now_playing')}>
        <Drawer.Grabber>
          <Drawer.GrabberIndicator />
        </Drawer.Grabber>
        <PlayerView
          {track}
          bind:closeButton
          onclose={close}
        />
      </Drawer.Content>
    </Drawer.Positioner>
  </Drawer.Root>
{/if}
