import {
  clampTime,
  inOrder,
  nextPosition,
  nextRepeat,
  previousPosition,
  type RepeatMode,
  shuffleOrder,
  upcoming,
} from './queue'

/** Volume of a player unmuted at 0. */
const UNMUTED_VOLUME = 0.5

/** What the player needs of a track: the app adds its own fields (title…). */
export interface AudioPlayerTrack {
  /** Unique within the app: a track playing from two lists is the same. */
  readonly id: string
  /** In seconds. */
  readonly duration: number
  /** Media URL, for when the catalog gets audio files. */
  readonly src?: string
}

export interface AudioPlayerOptions {
  /** Initial volume, from 0 to 1. */
  volume?: number
  /** Previous goes back to the start of the track after this many seconds. */
  restartAfter?: number
  /** Random source of the shuffle order (`Math.random`). */
  random?: () => number
}

export interface PlayOptions {
  /** Index of the track to start with, in the list order. */
  index?: number
  /**
   * Id of what the list is (an album, a playlist): tells apart a track
   * playing from two lists, and the play button of a whole list.
   */
  source?: string
}

/**
 * State of an audio player: the list playing, its order, the tracks added by
 * hand, playback, shuffle, repeat and volume. `AudioPlayer.Root` creates one;
 * an app that shares a player between islands creates it and hands it to
 * each `AudioPlayer.RootProvider`.
 *
 * It plays nothing by itself: `tick()` advances the playback
 * (`AudioPlayer.Playback` calls it for the tracks without media).
 */
export class AudioPlayerState<T extends AudioPlayerTrack = AudioPlayerTrack> {
  /** The list playing, in its own order. */
  tracks = $state.raw<readonly T[]>([])
  /** Id of the list playing (`PlayOptions.source`). */
  source = $state<string | undefined>()
  /** Play order: indices of `tracks`, shuffled or not. */
  order = $state.raw<readonly number[]>([])
  /** Position of the current track in `order`. */
  position = $state(0)
  /** Tracks added by hand, played before the rest of the list. */
  queued = $state.raw<readonly T[]>([])
  /** Track loaded in the player. */
  current = $state.raw<T | undefined>()
  playing = $state(false)
  /** From 0 to 1. */
  volume = $state(1)
  muted = $state(false)
  repeat = $state<RepeatMode>('off')

  #elapsed = $state(0)
  #shuffle = $state(false)
  readonly #restartAfter: number
  readonly #random: () => number

  /** Length of the current track, in seconds. */
  readonly duration = $derived(this.current?.duration ?? 0)

  /** Tracks of the list after the current one, in play order. */
  readonly upNext: readonly T[] = $derived(
    upcoming(this.order.length, this.position, this.repeat).map(
      (position) => this.tracks[this.order[position] as number] as T,
    ),
  )

  constructor(options: AudioPlayerOptions = {}) {
    this.volume = options.volume ?? 1
    this.#restartAfter = options.restartAfter ?? 3
    this.#random = options.random ?? Math.random
  }

  /** Playback time of the current track, in seconds. */
  get elapsed(): number {
    return this.#elapsed
  }

  set elapsed(seconds: number) {
    this.#elapsed = clampTime(seconds, this.duration)
  }

  /** Plays the list in a random order; the current track keeps playing. */
  get shuffle(): boolean {
    return this.#shuffle
  }

  set shuffle(on: boolean) {
    if (on === this.#shuffle) return
    this.#shuffle = on
    const index = this.order[this.position]
    this.order = this.#orderOf(index)
    this.position = index === undefined ? 0 : this.order.indexOf(index)
  }

  /** `track` is loaded, from the list `source` when given. */
  isCurrent(track: AudioPlayerTrack | undefined, source?: string): boolean {
    return (
      track !== undefined &&
      this.current?.id === track.id &&
      (source === undefined || source === this.source)
    )
  }

  /** `track` is playing, from the list `source` when given. */
  isPlaying(track: AudioPlayerTrack | undefined, source?: string): boolean {
    return this.playing && this.isCurrent(track, source)
  }

  /** The list `source` is playing. */
  isPlayingSource(source: string): boolean {
    return this.playing && this.source === source
  }

  /** Loads a list without playing it. */
  load(tracks: readonly T[], { index, source }: PlayOptions = {}): void {
    this.tracks = tracks
    this.source = source
    this.order = this.#orderOf(index)
    this.#select(
      this.#shuffle || index === undefined ? 0 : this.order.indexOf(index),
    )
  }

  /** Plays a list, or resumes the current track without one. */
  play(tracks?: readonly T[], options?: PlayOptions): void {
    if (tracks) this.load(tracks, options)
    this.playing = this.current !== undefined
  }

  pause(): void {
    this.playing = false
  }

  toggle(): void {
    if (this.playing) this.pause()
    else this.play()
  }

  /**
   * Play button of a track (`index`) or of a whole list: pauses or resumes
   * it when it is the current one, plays it otherwise.
   */
  toggleList(tracks: readonly T[], options: PlayOptions = {}): void {
    const current =
      options.index === undefined
        ? options.source !== undefined && options.source === this.source
        : this.isCurrent(tracks[options.index], options.source)
    if (current) this.toggle()
    else this.play(tracks, options)
  }

  /** The next track: the queue first, then the list, from its start at the end. */
  next(): void {
    if (this.#playQueued()) return
    const position = nextPosition(this.order.length, this.position, true)
    if (position !== undefined) this.#select(position)
  }

  /** Back to the start of the track, or the previous track at its start. */
  previous(): void {
    if (this.#elapsed > this.#restartAfter || this.order.length === 0) {
      this.#elapsed = 0
      return
    }
    this.#select(previousPosition(this.order.length, this.position))
  }

  /** The current track ended: the next one plays, if the order has one. */
  ended(): void {
    if (this.repeat === 'one') {
      this.#elapsed = 0
      return
    }
    if (this.#playQueued()) return
    const position = nextPosition(
      this.order.length,
      this.position,
      this.repeat === 'all',
    )
    if (position === undefined) {
      this.playing = false
      this.#elapsed = 0
    } else {
      this.#select(position)
    }
  }

  seek(seconds: number): void {
    this.elapsed = seconds
  }

  /** Advances the playback by `seconds`. */
  tick(seconds = 1): void {
    if (!this.playing || !this.current) return
    if (this.#elapsed + seconds >= this.duration) this.ended()
    else this.#elapsed += seconds
  }

  /** Adds tracks after the current one, before the rest of the list. */
  enqueue(...tracks: T[]): void {
    this.queued = [...this.queued, ...tracks]
  }

  clearQueue(): void {
    this.queued = []
  }

  cycleRepeat(): void {
    this.repeat = nextRepeat(this.repeat)
  }

  /** Sets the volume (0 to 1); 0 mutes, a louder volume unmutes. */
  setVolume(volume: number): void {
    this.volume = Math.min(Math.max(volume, 0), 1)
    this.muted = this.volume === 0
  }

  /** Mutes or unmutes; unmuting a silent player brings the volume back. */
  setMuted(muted: boolean): void {
    this.muted = muted
    if (!muted && this.volume === 0) this.volume = UNMUTED_VOLUME
  }

  #orderOf(first: number | undefined): number[] {
    return this.#shuffle
      ? shuffleOrder(this.tracks.length, first, this.#random)
      : inOrder(this.tracks.length)
  }

  #select(position: number): void {
    this.position = position
    this.current = this.tracks[this.order[position] as number]
    this.#elapsed = 0
  }

  #playQueued(): boolean {
    const [track, ...rest] = this.queued
    if (!track) return false
    this.queued = rest
    this.current = track
    this.#elapsed = 0
    return true
  }
}
