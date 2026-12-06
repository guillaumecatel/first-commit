<script lang="ts">
  import * as Inline from '../../inline'
  import * as Slider from '../../slider'
  import * as Text from '../../text'
  import { useAudioPlayer } from './context'
  import { formatTime } from './queue'

  /**
   * The time played and the length of the track, around a slider that
   * seeks. The slider tells the times to assistive technologies.
   */
  interface Props extends Pick<Slider.RootProps, 'size'> {
    label?: string
    /** Text of the slider's value: `3:12 of 4:05` by default. */
    valueText?: (elapsed: string, duration: string) => string
  }

  let {
    label = 'Seek',
    valueText = (elapsed, duration) => `${elapsed} of ${duration}`,
    size = 'sm',
  }: Props = $props()

  const player = useAudioPlayer()
</script>

<Inline.Root
  gap="sm"
  wrap={false}
>
  <Text.Root
    as="span"
    variant="code-sm"
    tone="subtle"
    numeric
    aria-hidden="true"
    >{formatTime(player.elapsed)}</Text.Root
  >
  <Slider.Root
    {size}
    value={[player.elapsed]}
    max={Math.max(player.duration, 1)}
    aria-label={[label]}
    getAriaValueText={(details) =>
      valueText(formatTime(details.value), formatTime(player.duration))}
    disabled={!player.current}
    onValueChange={(details) => player.seek(details.value[0] ?? 0)}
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
  <Text.Root
    as="span"
    variant="code-sm"
    tone="subtle"
    numeric
    aria-hidden="true"
    >{formatTime(player.duration)}</Text.Root
  >
</Inline.Root>
