<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'

  import type { Track } from '../../data/catalog'
  import { player } from '../../lib/app'
  import PlayIcon from '../PlayIcon.svelte'

  /**
   * Plays or pauses the current track, or a list (`tracks`) or one of its
   * tracks (`index`). With `pauseLabel`, its name follows the state; without,
   * it keeps `label` and is pressed while it plays.
   */
  interface Props {
    tracks?: readonly Track[]
    index?: number
    /** Id of the list (album, playlist). */
    source?: string
    label?: string
    pauseLabel?: string
    /** Shows the label next to the icon. */
    text?: boolean
    variant?: 'solid' | 'outline' | 'subtle' | 'ghost'
    tone?: 'accent' | 'neutral'
    size?: 'sm' | 'md' | 'lg'
  }

  let {
    tracks,
    index,
    source,
    label = 'Play',
    pauseLabel,
    text = false,
    variant,
    tone,
    size,
  }: Props = $props()

  const playing = $derived.by(() => {
    if (tracks === undefined) return player.playing
    if (index === undefined) {
      return source !== undefined && player.isPlayingSource(source)
    }
    return player.isPlaying(tracks[index], source)
  })

  const name = $derived(
    pauseLabel !== undefined && playing ? pauseLabel : label,
  )

  function onclick() {
    if (tracks === undefined) player.toggle()
    else player.toggleList(tracks, { index, source })
  }
</script>

<Button.Root
  {variant}
  {tone}
  {size}
  iconOnly={!text}
  aria-label={text ? undefined : name}
  aria-pressed={pauseLabel === undefined ? playing : undefined}
  disabled={tracks === undefined ? !player.current : tracks.length === 0}
  {onclick}
>
  <PlayIcon {playing} />
  {#if text}
    {name}
  {/if}
</Button.Root>
