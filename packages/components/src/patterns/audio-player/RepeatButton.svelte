<script lang="ts">
  import type { Snippet } from 'svelte'

  import * as Button from '../../button'
  import type { ButtonVariants } from '../../recipes'
  import { useAudioPlayer } from './context'
  import type { RepeatMode } from './queue'

  /**
   * Cycles through the repeat modes: off, the whole list, the current track.
   * Its name says the mode; its content (an icon) receives it.
   */
  interface Props extends Pick<ButtonVariants, 'tone' | 'size'> {
    class?: string
    /** Name of the button in each mode. */
    labels?: Record<RepeatMode, string>
    ref?: HTMLButtonElement | HTMLAnchorElement | null
    children?: Snippet<[{ mode: RepeatMode }]>
  }

  let {
    labels = { off: 'Repeat: off', all: 'Repeat: all', one: 'Repeat: track' },
    tone = 'neutral',
    ref = $bindable(null),
    children,
    ...props
  }: Props = $props()

  const player = useAudioPlayer()
</script>

<!-- Subtle while on, like a pressed toggle. -->
<Button.Root
  bind:ref
  variant={player.repeat === 'off' ? 'ghost' : 'subtle'}
  {tone}
  iconOnly
  aria-label={labels[player.repeat]}
  onclick={() => player.cycleRepeat()}
  {...props}
  >{@render children?.({ mode: player.repeat })}</Button.Root
>
