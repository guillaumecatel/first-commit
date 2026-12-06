<script lang="ts">
  import type { Snippet } from 'svelte'

  import * as Inline from '../../inline'
  import * as Slider from '../../slider'
  import * as Toggle from '../../toggle'
  import { useAudioPlayer } from './context'

  /**
   * Mute, and the volume from 0 to 100 (it reads 0 while muted). The content
   * of the mute toggle (an icon) receives the state.
   */
  interface Props extends Pick<Slider.RootProps, 'size'> {
    muteLabel?: string
    label?: string
    children?: Snippet<[{ muted: boolean }]>
  }

  let {
    muteLabel = 'Mute',
    label = 'Volume',
    size = 'sm',
    children,
  }: Props = $props()

  const player = useAudioPlayer()
</script>

<Inline.Root
  gap="xs"
  wrap={false}
>
  <Toggle.Root
    {size}
    bind:pressed={() => player.muted, (on) => player.setMuted(on ?? false)}
    aria-label={muteLabel}
    >{@render children?.({ muted: player.muted })}</Toggle.Root
  >
  <Slider.Root
    {size}
    value={[player.muted ? 0 : Math.round(player.volume * 100)]}
    max={100}
    aria-label={[label]}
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
