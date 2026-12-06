<script lang="ts">
  import type { Snippet } from 'svelte'

  import * as Button from '../../button'
  import type { ButtonVariants } from '../../recipes'
  import { useAudioPlayer } from './context'
  import type { AudioPlayerTrack } from './state.svelte'

  /**
   * Plays or pauses the current track, or a list (`tracks`) or one of its
   * tracks (`index`). With `pauseLabel`, its name follows the state; without,
   * it keeps `label` and is pressed while it plays. Its content (an icon, a
   * text) receives the state.
   */
  interface Props extends Pick<ButtonVariants, 'variant' | 'tone' | 'size'> {
    class?: string
    tracks?: readonly AudioPlayerTrack[]
    index?: number
    /** Id of the list (an album, a playlist). */
    source?: string
    label?: string
    pauseLabel?: string
    /** Square button: the label names it for assistive technologies only. */
    iconOnly?: boolean
    ref?: HTMLButtonElement | HTMLAnchorElement | null
    children?: Snippet<[{ playing: boolean }]>
  }

  let {
    tracks,
    index,
    source,
    label = 'Play',
    pauseLabel,
    iconOnly = true,
    ref = $bindable(null),
    children,
    ...props
  }: Props = $props()

  const player = useAudioPlayer()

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
  bind:ref
  {iconOnly}
  aria-label={iconOnly ? name : undefined}
  aria-pressed={pauseLabel === undefined ? playing : undefined}
  disabled={tracks === undefined ? !player.current : tracks.length === 0}
  {onclick}
  {...props}
>
  {@render children?.({ playing })}
  {#if !iconOnly}
    {name}
  {/if}
</Button.Root>
