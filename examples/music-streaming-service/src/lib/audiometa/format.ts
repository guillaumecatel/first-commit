/** Display helpers for audiometa.io objects. */
import type { AudioFeatures, Image, SimplifiedArtist } from './types'

const PITCHES = [
  'C',
  'C♯',
  'D',
  'D♯',
  'E',
  'F',
  'F♯',
  'G',
  'G♯',
  'A',
  'A♯',
  'B',
] as const

/** `C♯ minor`, `G major`, or null when the key is unknown. */
export const formatKey = ({
  key,
  mode,
}: Pick<AudioFeatures, 'key' | 'mode'>): string | null => {
  if (key === null) return null
  const pitch = PITCHES[key]
  return mode === null ? pitch : `${pitch} ${mode === 1 ? 'major' : 'minor'}`
}

/** `3:25`, or null. */
export const formatDuration = (ms: number | null): string | null => {
  if (ms === null) return null
  const seconds = Math.round(ms / 1000)
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}

/** `Drake, Wizkid`. */
export const artistNames = (artists: readonly SimplifiedArtist[]) =>
  artists.map((artist) => artist.name).join(', ')

/**
 * The smallest picture at least `size` pixels wide, else the largest. The
 * API often leaves the sizes unknown (null): then the first picture.
 */
export const pickImage = (
  images: readonly Image[],
  size: number,
): Image | undefined => {
  const sized = images
    .filter((image) => image.width !== null)
    .sort((a, b) => (a.width ?? 0) - (b.width ?? 0))
  return (
    sized.find((image) => (image.width ?? 0) >= size) ??
    sized.at(-1) ??
    images[0]
  )
}
