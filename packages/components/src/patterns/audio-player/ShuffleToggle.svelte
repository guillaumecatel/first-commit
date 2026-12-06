<script lang="ts">
  import type { Snippet } from 'svelte'

  import * as Toggle from '../../toggle'
  import { useAudioPlayer } from './context'

  /**
   * Shuffles the list, pressed while on; the current track keeps playing. Its
   * content is an icon.
   */
  interface Props extends Pick<Toggle.RootProps, 'size' | 'class'> {
    label?: string
    ref?: HTMLElement | null
    children?: Snippet
  }

  let {
    label = 'Shuffle',
    ref = $bindable(null),
    children,
    ...props
  }: Props = $props()

  const player = useAudioPlayer()
</script>

<Toggle.Root
  bind:ref
  bind:pressed={() => player.shuffle, (on) => (player.shuffle = on ?? false)}
  aria-label={label}
  {...props}
  >{@render children?.()}</Toggle.Root
>
