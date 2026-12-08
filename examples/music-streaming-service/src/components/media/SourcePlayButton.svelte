<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { player } from '#/lib/app'
  import { toggleSource } from '#/lib/queue/client'
  import { m } from '#/messages/messages'

  /**
   * Plays an album, a playlist or a mix, or pauses it while it plays. Its
   * queue is loaded from `queue` on the first click.
   */
  interface Props {
    /** The source (`album-302127`). */
    source: string
    /** URL of its queue (`/api/queue/…`). */
    queue: string
    /** Its title, in the label of the button. */
    title: string
  }

  let { source, queue, title }: Props = $props()

  const playing = $derived(player.isPlayingSource(source))
</script>

<Button.Root
  iconOnly
  aria-label={m[
    `examples.music-streaming-app.home.${playing ? 'pause' : 'play'}`
  ]({
    title,
  })}
  onclick={() => toggleSource(source, queue)}
>
  {#if playing}
    <PauseIcon fill="currentColor" />
  {:else}
    <PlayIcon fill="currentColor" />
  {/if}
</Button.Root>
