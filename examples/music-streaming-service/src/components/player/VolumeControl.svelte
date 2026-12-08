<script lang="ts">
  import * as Slider from '@first-commit/svelte/components/slider'
  import * as Inline from '@first-commit/svelte/layout/inline'

  import { player } from '#/lib/app'
  import { keepSwipe } from './keep-swipe'
  import MuteToggle from './MuteToggle.svelte'
  import { control } from './messages'

  /**
   * Mute, and the volume (0 while muted), across the opened player: out of
   * the design system player, it drives the shared state.
   */
</script>

<Inline.Root
  gap="sm"
  wrap={false}
  {...keepSwipe}
>
  <MuteToggle />
  <Slider.Root
    size="sm"
    value={[player.muted ? 0 : player.volume]}
    max={1}
    step={0.01}
    aria-label={[control('volume')]}
    onValueChange={(details) => {
      player.volume = details.value[0] ?? 0
      player.muted = false
    }}
  >
    <Slider.Control>
      <Slider.Track>
        <Slider.Range />
      </Slider.Track>
      <Slider.Thumb index={0}>
        <Slider.HiddenInput />
      </Slider.Thumb>
    </Slider.Control>
  </Slider.Root>
</Inline.Root>
