/**
 * Generative monochrome covers: a seed always draws the same artwork. Like
 * real album art, a cover keeps its own colors in every theme. Served as
 * static SVG files by `src/pages/covers/[id].svg.ts`.
 */
import type { ArtworkKind } from './catalog'

const SIZE = 100
const PAPER = '#e9e8e4'
const INK = '#161616'

/** Deterministic pseudo-random numbers (mulberry32). */
function random(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let next = state
    next = Math.imul(next ^ (next >>> 15), next | 1)
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61)
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296
  }
}

const round = (value: number) => Number(value.toFixed(2))

function marks(kind: ArtworkKind, seed: number): string[] {
  const rand = random(seed * 7919 + 17)
  const between = (min: number, max: number) => min + rand() * (max - min)
  const circle = (
    cx: number,
    cy: number,
    r: number,
    tone: number,
    stroke?: number,
  ) =>
    stroke
      ? `<circle cx="${round(cx)}" cy="${round(cy)}" r="${round(r)}" fill="none" stroke="currentColor" stroke-width="${stroke}" opacity="${round(tone)}"/>`
      : `<circle cx="${round(cx)}" cy="${round(cy)}" r="${round(r)}" fill="currentColor" opacity="${round(tone)}"/>`
  switch (kind) {
    case 'orbit': {
      const cx = between(30, 70)
      const cy = between(30, 70)
      return Array.from({ length: 9 }, (_, index) =>
        circle(
          cx + index * between(-1.5, 1.5),
          cy + index * between(-1, 1),
          6 + index * between(5, 7),
          0.9 - index * 0.08,
          0.6,
        ),
      )
    }
    case 'grid': {
      const result: string[] = []
      for (let x = 5; x < SIZE; x += 10) {
        for (let y = 5; y < SIZE; y += 10) {
          const r = rand()
          result.push(circle(x, y, r * r * 4.2 + 0.4, 0.85))
        }
      }
      return result
    }
    case 'bars': {
      const result: string[] = []
      let x = 0
      while (x < SIZE) {
        const w = between(1, 9)
        if (rand() > 0.35) {
          result.push(
            `<rect x="${round(x)}" y="0" width="${round(w)}" height="${SIZE}" fill="currentColor" opacity="${round(between(0.15, 0.95))}"/>`,
          )
        }
        x += w + between(0.5, 4)
      }
      return result
    }
    case 'arcs': {
      const size = SIZE / 2
      const result: string[] = []
      for (let col = 0; col < 2; col++) {
        for (let row = 0; row < 2; row++) {
          const corner = Math.floor(rand() * 4)
          const cx = col * size + (corner % 2) * size
          const cy = row * size + Math.floor(corner / 2) * size
          const sweep = corner === 0 || corner === 3 ? 0 : 1
          const start =
            corner % 2 === 0 ? `${cx + size} ${cy}` : `${cx - size} ${cy}`
          const end = corner < 2 ? `${cx} ${cy + size}` : `${cx} ${cy - size}`
          const tone = [0.9, 0.55, 0.25][Math.floor(rand() * 3)] ?? 0.9
          result.push(
            `<path d="M${cx} ${cy}L${start}A${size} ${size} 0 0 ${sweep} ${end}Z" fill="currentColor" opacity="${tone}"/>`,
          )
        }
      }
      return result
    }
    case 'waves': {
      const amplitude = between(3, 8)
      const frequency = between(0.05, 0.12)
      const phase = rand() * Math.PI * 2
      return Array.from({ length: SIZE / 4 + 4 }, (_, line) => {
        const y0 = line * 4 - 6
        const points = Array.from({ length: 26 }, (_, step) => {
          const x = step * 4
          const y =
            y0 +
            Math.sin(x * frequency + phase + line * 0.18) *
              amplitude *
              Math.sin((line / (SIZE / 4)) * Math.PI)
          return `${x} ${y.toFixed(2)}`
        })
        return `<path d="M${points.join('L')}" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.8"/>`
      })
    }
    case 'sphere': {
      const cx = round(between(40, 60))
      const cy = round(SIZE * between(0.42, 0.58))
      const r = round(SIZE * between(0.28, 0.36))
      return [
        '<defs><radialGradient id="light" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stop-color="currentColor" stop-opacity="0.08"/><stop offset="1" stop-color="currentColor" stop-opacity="0.95"/></radialGradient></defs>',
        `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#light)"/>`,
      ]
    }
  }
}

export function cover(
  kind: ArtworkKind,
  seed: number,
  inverted = false,
): string {
  const paper = inverted ? INK : PAPER
  const ink = inverted ? PAPER : INK
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" color="${ink}">`,
    `<rect width="${SIZE}" height="${SIZE}" fill="${paper}"/>`,
    ...marks(kind, seed),
    '</svg>',
  ].join('')
}
