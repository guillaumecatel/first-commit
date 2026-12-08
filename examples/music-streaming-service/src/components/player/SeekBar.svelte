<script lang="ts">
  import { formatTime } from '@first-commit/svelte/components/media-player'
  import * as Slider from '@first-commit/svelte/components/slider'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Inline from '@first-commit/svelte/layout/inline'

  import { player } from '#/lib/app'
  import { keepSwipe } from './keep-swipe'
  import { control, timeText } from './messages'

  /**
   * The seek bar, between the time played and the duration. The times are
   * hidden from assistive technologies: the slider tells them.
   */
</script>

{#snippet time(seconds: number)}
  <Text.Root
    as="span"
    variant="code-sm"
    tone="subtle"
    numeric
    aria-hidden="true"
    >{formatTime(seconds)}</Text.Root
  >
{/snippet}

<Inline.Root
  gap="sm"
  wrap={false}
  {...keepSwipe}
>
  {@render time(player.elapsed)}
  <Slider.Root
    size="sm"
    value={[player.elapsed]}
    max={Math.max(player.duration, 1)}
    aria-label={[control('seek')]}
    getAriaValueText={(details) =>
      timeText(formatTime(details.value), formatTime(player.duration))}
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
  {@render time(player.duration)}
</Inline.Root>
