<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import HeartIcon from '@lucide/svelte/icons/heart'

  import { liked, toggleLike } from '#/lib/stores/liked'
  import { m } from '#/messages/messages'

  /**
   * Likes a track, or unlikes it: a heart, filled once liked. A toggle
   * (`aria-pressed`), so its name stays the same.
   */
  interface Props {
    track: { id: string; title: string }
    /** The liked tracks, as the server rendered them. */
    initial?: readonly string[]
    size?: 'sm' | 'md'
  }

  const { track, initial = [], size = 'sm' }: Props = $props()

  const pressed = $derived(($liked ?? initial).includes(track.id))
</script>

<Button.Root
  variant="ghost"
  tone="neutral"
  {size}
  iconOnly
  aria-label={m['examples.music-streaming-app.liked.like']({
    title: track.title,
  })}
  aria-pressed={pressed}
  onclick={() => toggleLike(track.id)}
>
  <HeartIcon fill={pressed ? 'currentColor' : 'none'} />
</Button.Root>
