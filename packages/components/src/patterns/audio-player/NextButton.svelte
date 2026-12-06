<script lang="ts">
  import type { Snippet } from 'svelte'

  import * as Button from '../../button'
  import type { ButtonVariants } from '../../recipes'
  import { useAudioPlayer } from './context'

  /** The next track: the queue first, then the rest of the list. Its content is an icon. */
  interface Props extends Pick<ButtonVariants, 'variant' | 'tone' | 'size'> {
    class?: string
    label?: string
    ref?: HTMLButtonElement | HTMLAnchorElement | null
    children?: Snippet
  }

  let {
    label = 'Next track',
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
  onclick={() => player.next()}
  {...props}
  >{@render children?.()}</Button.Root
>
