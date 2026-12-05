<script lang="ts">
  import * as Inline from '@first-commit/components/inline'
  import * as Slider from '@first-commit/components/slider'
  import * as Text from '@first-commit/components/text'

  import { player } from '../../lib/app'
  import { formatTime } from '../../lib/player/queue'
</script>

<!-- The slider tells the times to assistive technologies. -->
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
    size="sm"
    value={[player.elapsed]}
    max={Math.max(player.duration, 1)}
    aria-label={['Seek']}
    getAriaValueText={(details) =>
      `${formatTime(details.value)} of ${formatTime(player.duration)}`}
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
