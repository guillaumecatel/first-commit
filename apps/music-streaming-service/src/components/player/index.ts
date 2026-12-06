/**
 * The music player of the app, as composable parts: the parts of the audio
 * player pattern with the app's icons, and the app's own (the track, the
 * queue). The pattern's parts read the player of the closest
 * `AudioPlayer.RootProvider`: each island that renders them wraps itself in
 * one, with the app's player (`src/lib/app.ts`).
 */
export { Progress } from '@first-commit/components/patterns/audio-player'
export { default as Bar } from './Bar.svelte'
export { default as Current } from './Current.svelte'
export { default as NextButton } from './NextButton.svelte'
export { default as OpenButton } from './OpenButton.svelte'
export { default as PlayButton } from './PlayButton.svelte'
export { default as PreviousButton } from './PreviousButton.svelte'
export { default as Queue } from './Queue.svelte'
export { default as QueueToggle } from './QueueToggle.svelte'
export { default as RepeatButton } from './RepeatButton.svelte'
export { default as ShuffleToggle } from './ShuffleToggle.svelte'
export { default as TrackItem } from './TrackItem.svelte'
export { default as UpNext } from './UpNext.svelte'
export { default as Volume } from './Volume.svelte'
