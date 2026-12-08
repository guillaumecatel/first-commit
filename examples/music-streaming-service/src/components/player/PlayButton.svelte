<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { player } from '#/lib/app'
  import { control } from './messages'

  /** Plays or pauses the track loaded. */
  interface Props {
    size?: 'md' | 'lg'
  }

  let { size = 'md' }: Props = $props()
</script>

<Button.Root
  {size}
  iconOnly
  aria-label={control(player.playing ? 'pause' : 'play')}
  onclick={() => player.toggle()}
>
  {#if player.playing}
    <PauseIcon fill="currentColor" />
  {:else}
    <PlayIcon fill="currentColor" />
  {/if}
</Button.Root>
