<script lang="ts">
  import * as Slider from '@first-commit/svelte/components/slider'
  import * as Swap from '@first-commit/svelte/components/swap'
  import * as Toggle from '@first-commit/svelte/components/toggle'
  import * as Inline from '@first-commit/svelte/layout/inline'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'

  import { player } from '../../lib/app'
</script>

<!-- Mute, and the volume from 0 to 100 (it reads 0 while muted). -->
<Inline.Root
  gap="xs"
  wrap={false}
>
  <Toggle.Root
    size="sm"
    bind:pressed={() => player.muted, (on) => player.setMuted(on ?? false)}
    aria-label="Mute"
  >
    <Swap.Root swap={player.muted}>
      <Swap.Indicator type="on"><VolumeXIcon /></Swap.Indicator>
      <Swap.Indicator type="off"><Volume2Icon /></Swap.Indicator>
    </Swap.Root>
  </Toggle.Root>
  <Slider.Root
    size="sm"
    value={[player.muted ? 0 : Math.round(player.volume * 100)]}
    max={100}
    aria-label={['Volume']}
    onValueChange={(details) => player.setVolume((details.value[0] ?? 0) / 100)}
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
