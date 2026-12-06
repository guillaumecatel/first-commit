/**
 * Audio player pattern: parts wired to a shared player (`AudioPlayerState`),
 * composed from the design system components. Icons come through the parts'
 * children; the layout is the app's.
 */
import type { ComponentProps } from 'svelte'

import type Context from './Context.svelte'
import type NextButton from './NextButton.svelte'
import type PlayButton from './PlayButton.svelte'
import type Playback from './Playback.svelte'
import type PreviousButton from './PreviousButton.svelte'
import type Progress from './Progress.svelte'
import type RepeatButton from './RepeatButton.svelte'
import type Root from './Root.svelte'
import type RootProvider from './RootProvider.svelte'
import type ShuffleToggle from './ShuffleToggle.svelte'
import type Volume from './Volume.svelte'

export { default as Context } from './Context.svelte'
export { useAudioPlayer } from './context'
export { default as NextButton } from './NextButton.svelte'
export { default as PlayButton } from './PlayButton.svelte'
export { default as Playback } from './Playback.svelte'
export { default as PreviousButton } from './PreviousButton.svelte'
export { default as Progress } from './Progress.svelte'
export { formatTime, type RepeatMode } from './queue'
export { default as RepeatButton } from './RepeatButton.svelte'
export { default as Root } from './Root.svelte'
export { default as RootProvider } from './RootProvider.svelte'
export { default as ShuffleToggle } from './ShuffleToggle.svelte'
export {
  type AudioPlayerOptions,
  AudioPlayerState,
  type AudioPlayerTrack,
  type PlayOptions,
} from './state.svelte'
export { default as Volume } from './Volume.svelte'

export type ContextProps = ComponentProps<typeof Context>
export type NextButtonProps = ComponentProps<typeof NextButton>
export type PlayButtonProps = ComponentProps<typeof PlayButton>
export type PlaybackProps = ComponentProps<typeof Playback>
export type PreviousButtonProps = ComponentProps<typeof PreviousButton>
export type ProgressProps = ComponentProps<typeof Progress>
export type RepeatButtonProps = ComponentProps<typeof RepeatButton>
export type RootProps = ComponentProps<typeof Root>
export type RootProviderProps = ComponentProps<typeof RootProvider>
export type ShuffleToggleProps = ComponentProps<typeof ShuffleToggle>
export type VolumeProps = ComponentProps<typeof Volume>
