<script lang="ts">
  import * as MediaPlayer from '@first-commit/svelte/components/media-player'
  import type { Snippet } from 'svelte'

  import { position } from '#/lib/player/position.svelte'
  import { next, player, setPlaying, type Track } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  /**
   * Plays the track loaded in the store: the design system's media player,
   * with the audio, around its parts (`children`: header, controls…). The
   * store and the audio stay in step: a play button of the page plays it,
   * its own controls pause it. At its end, the next track of the queue
   * plays, or the same one again (`repeat: 'one'`, a loop). Its position
   * is shared (`position`), for the controls outside the player.
   */
  interface Props {
    track: Track
    children: Snippet
  }

  const { track, children }: Props = $props()

  // A new track starts from the beginning: the position is kept by the
  // player, which the new audio element would take.
  $effect.pre(() => {
    track.id
    position.time = 0
  })

  const t = (key: 'play' | 'pause' | 'seek' | 'volume' | 'mute') =>
    m[`examples.music-streaming-app.player.controls.${key}`]()

  const translations: Partial<MediaPlayer.MediaPlayerTranslations> = {
    play: t('play'),
    pause: t('pause'),
    seek: t('seek'),
    volume: t('volume'),
    mute: t('mute'),
    timeText: (current, duration) =>
      m['examples.music-streaming-app.player.controls.time_text']({
        current,
        duration,
      }),
  }
</script>

<MediaPlayer.Root
  variant="minimal"
  size="sm"
  {translations}
  bind:paused={() => !$player.playing, (paused) => setPlaying(!paused)}
  bind:currentTime={() => position.time, (time) => (position.time = time)}
>
  <!-- A new element per track. -->
  {#key track.id}
    <MediaPlayer.Audio
      src={track.src}
      autoplay={$player.playing}
      loop={$player.repeat === 'one'}
      onended={next}
    />
  {/key}
  {@render children()}
</MediaPlayer.Root>
