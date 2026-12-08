/**
 * Labels of the player, from the Paraglide messages: `t` for the player's
 * own, `control` for the controls it shares with the design system
 * `MediaPlayer`.
 */
import type { MediaPlayerTranslations } from '@first-commit/svelte/components/media-player'

import { m } from '#/messages/messages'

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

type ControlKey = 'play' | 'pause' | 'seek' | 'volume' | 'mute'

export const t = (key: Key) => m[`examples.music-streaming-app.player.${key}`]()

export const control = (key: ControlKey) =>
  m[`examples.music-streaming-app.player.controls.${key}`]()

/** "1:02 of 3:30", read out by the seek bar. */
export const timeText = (current: string, duration: string) =>
  m['examples.music-streaming-app.player.controls.time_text']({
    current,
    duration,
  })

/** Labels of the controls of the design system player. */
export const mediaPlayerLabels = (): MediaPlayerTranslations => ({
  play: control('play'),
  pause: control('pause'),
  seekBackward: (seconds) =>
    m['examples.music-streaming-app.player.controls.seek_backward']({
      seconds,
    }),
  seekForward: (seconds) =>
    m['examples.music-streaming-app.player.controls.seek_forward']({
      seconds,
    }),
  seek: control('seek'),
  timeText,
  volume: control('volume'),
  mute: control('mute'),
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
