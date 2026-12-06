<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements'

  /**
   * The mark of Tonal, an icon like those of Lucide: a T whose stem is the
   * line of a treble clef (its spiral, its tail and its dot). It takes the
   * color of the text; decorative, next to the name it goes with.
   * `public/logo.svg` is the same mark, as a file.
   */
  let props: SVGAttributes<SVGSVGElement> = $props()
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 64 64"
  fill="none"
  stroke="currentColor"
  stroke-width="5"
  stroke-linecap="round"
  stroke-linejoin="round"
  aria-hidden="true"
  {...props}
>
  <path d="M13 8H51" />
  <path d="M32 8V53q0 5.5-5.5 5.5" />
  <circle
    cx="25"
    cy="55.5"
    r="4.25"
    fill="currentColor"
    stroke="none"
  />
  <path
    d="M32 28A10.5 10.5 0 0 1 42.5 38.5A10 10 0 0 1 32.5 48.5A9 9 0 0 1 23.5 39.5A7 7 0 0 1 30.5 32.5A4.5 4.5 0 0 1 35 37"
  />
</svg>
