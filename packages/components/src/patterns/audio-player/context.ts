import { createContext } from 'svelte'

import type { AudioPlayerState, AudioPlayerTrack } from './state.svelte'

const [getAudioPlayer, setAudioPlayer] =
  createContext<AudioPlayerState<AudioPlayerTrack>>()

export { setAudioPlayer }

/**
 * The player of the closest `AudioPlayer.Root` or `RootProvider`, typed with
 * the app's tracks.
 */
export const useAudioPlayer = <
  T extends AudioPlayerTrack = AudioPlayerTrack,
>() => getAudioPlayer() as unknown as AudioPlayerState<T>
