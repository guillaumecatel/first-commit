<script lang="ts">
  import * as AudioPlayer from '@first-commit/components/patterns/audio-player'

  import type { Track } from '../../data/catalog'
  import PlayIcon from '../PlayIcon.svelte'

  /**
   * The play button of the pattern, with the app's icon: plays or pauses the
   * current track, or a list (`tracks`) or one of its tracks (`index`).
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

  let { text = false, ...props }: Props = $props()
</script>

<AudioPlayer.PlayButton
  iconOnly={!text}
  {...props}
>
  {#snippet children({ playing })}
    <PlayIcon {playing} />
  {/snippet}
</AudioPlayer.PlayButton>
