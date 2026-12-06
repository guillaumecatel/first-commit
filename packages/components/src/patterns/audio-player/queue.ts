/**
 * Play order of a player, as pure functions over track positions: the
 * `PlayerState` keeps the reactive state, these compute what plays next.
 */

/** Repeat modes, in the order the repeat button cycles through them. */
export const REPEAT_MODES = ['off', 'all', 'one'] as const

export type RepeatMode = (typeof REPEAT_MODES)[number]

/** The repeat mode after `mode`. */
export function nextRepeat(mode: RepeatMode): RepeatMode {
  return (
    REPEAT_MODES[(REPEAT_MODES.indexOf(mode) + 1) % REPEAT_MODES.length] ??
    'off'
  )
}

/** Track indices in list order. */
export function inOrder(length: number): number[] {
  return Array.from({ length }, (_, index) => index)
}

/**
 * Track indices in a random order (Fisher–Yates), `first` first: turning
 * shuffle on keeps the current track playing.
 */
export function shuffleOrder(
  length: number,
  first?: number,
  random: () => number = Math.random,
): number[] {
  const rest = inOrder(length).filter((index) => index !== first)
  for (let index = rest.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1))
    ;[rest[index], rest[other]] = [rest[other] as number, rest[index] as number]
  }
  return first === undefined || first < 0 || first >= length
    ? rest
    : [first, ...rest]
}

/**
 * Positions in the order after `position`: the rest of the list, then its
 * start again when the whole list repeats.
 */
export function upcoming(
  length: number,
  position: number,
  repeat: RepeatMode,
): number[] {
  const after = inOrder(length).slice(position + 1)
  return repeat === 'all' ? [...after, ...inOrder(position)] : after
}

/**
 * Position after `position`, or `undefined` at the end of the list. `wrap`
 * goes back to the start: a press on next always plays something, the end of
 * a track only when the whole list repeats.
 */
export function nextPosition(
  length: number,
  position: number,
  wrap: boolean,
): number | undefined {
  if (length === 0) return undefined
  if (position + 1 < length) return position + 1
  return wrap ? 0 : undefined
}

/** Position before `position`, from the start back to the end. */
export function previousPosition(length: number, position: number): number {
  return length === 0 ? 0 : (position - 1 + length) % length
}

/** `seconds` within `0`…`duration`. */
export function clampTime(seconds: number, duration: number): number {
  return Math.min(Math.max(seconds, 0), Math.max(duration, 0))
}

/** A duration as `m:ss`, or `h:mm:ss` from an hour. */
export function formatTime(seconds: number): string {
  const total = Math.max(Math.floor(seconds), 0)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const rest = String(total % 60).padStart(2, '0')
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}`
    : `${minutes}:${rest}`
}
