<script lang="ts">
  import type { Snippet } from 'svelte'

  import * as Button from '../../button'
  import type { ButtonVariants } from '../../recipes'
  import { useAudioPlayer } from './context'

  /** Back to the start of the track, or the previous track at its start. Its content is an icon. */
  interface Props extends Pick<ButtonVariants, 'variant' | 'tone' | 'size'> {
    class?: string
    label?: string
    ref?: HTMLButtonElement | HTMLAnchorElement | null
    children?: Snippet
  }

  let {
    label = 'Previous track',
    variant = 'ghost',
    tone = 'neutral',
    ref = $bindable(null),
    children,
    ...props
  }: Props = $props()

  const player = useAudioPlayer()
</script>

<Button.Root
  bind:ref
  {variant}
  {tone}
  iconOnly
  aria-label={label}
  disabled={!player.current}
  onclick={() => player.previous()}
  {...props}
  >{@render children?.()}</Button.Root
>
