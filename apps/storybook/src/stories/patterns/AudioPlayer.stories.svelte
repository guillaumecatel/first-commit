<script
  lang="ts"
  module
>
  import * as Heading from '@first-commit/components/heading'
  import * as Inline from '@first-commit/components/inline'
  import * as AudioPlayer from '@first-commit/components/patterns/audio-player'
  import * as Stack from '@first-commit/components/stack'
  import * as Text from '@first-commit/components/text'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import RepeatIcon from '@lucide/svelte/icons/repeat'
  import Repeat1Icon from '@lucide/svelte/icons/repeat-1'
  import ShuffleIcon from '@lucide/svelte/icons/shuffle'
  import SkipBackIcon from '@lucide/svelte/icons/skip-back'
  import SkipForwardIcon from '@lucide/svelte/icons/skip-forward'
  import Volume2Icon from '@lucide/svelte/icons/volume-2'
  import VolumeXIcon from '@lucide/svelte/icons/volume-x'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { expect, within } from 'storybook/test'

  import { m } from '../../translations/messages.js'

  /** A track of the stories: what the player needs, and what they show. */
  interface Song extends AudioPlayer.AudioPlayerTrack {
    title: string
    artist: string
  }

  // Made-up tracks, without media: the player's clock plays them.
  const TRACKS: Song[] = [
    {
      id: 'harbour-lights',
      title: 'Harbour Lights',
      artist: 'Mira Aalto',
      duration: 301,
    },
    {
      id: 'afterimage',
      title: 'Afterimage',
      artist: 'Oren Vale',
      duration: 198,
    },
    {
      id: 'salt-glass',
      title: 'Salt Glass',
      artist: 'Mira Aalto',
      duration: 218,
    },
  ]

  const song = (track: AudioPlayer.AudioPlayerTrack | undefined) =>
    track as Song | undefined

  /** A player shared by two providers, as two Astro islands would. */
  function sharedPlayer() {
    const player = new AudioPlayer.AudioPlayerState<Song>()
    player.load(TRACKS)
    return player
  }

  const { Story } = defineMeta({
    title: 'Patterns/AudioPlayer',
    component: AudioPlayer.Root,
    parameters: {
      docs: {
        description: {
          component:
            "Pattern: parts of an audio player (play, previous, next, shuffle, repeat, progress, volume) wired to a shared player, composed from the design system components. Icons come through the parts' children; the layout is up to the app. `Root` creates a player; `RootProvider` shares one created outside, between islands.",
        },
      },
    },
    args: { tracks: TRACKS },
    argTypes: { tracks: { control: false } },
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet track()}
  <AudioPlayer.Context>
    {#snippet children(player)}
      <Stack.Root gap="none">
        <Text.Root variant="body-md">{song(player.current)?.title}</Text.Root>
        <Text.Root
          variant="caption"
          tone="muted"
          >{song(player.current)?.artist}</Text.Root
        >
      </Stack.Root>
    {/snippet}
  </AudioPlayer.Context>
{/snippet}

{#snippet playButton()}
  <AudioPlayer.PlayButton
    label={m.common_play()}
    pauseLabel={m.common_pause()}
  >
    {#snippet children({ playing })}
      {#if playing}
        <PauseIcon fill="currentColor" />
      {:else}
        <PlayIcon fill="currentColor" />
      {/if}
    {/snippet}
  </AudioPlayer.PlayButton>
{/snippet}

{#snippet controls()}
  <Inline.Root
    gap="xs"
    justify="center"
    wrap={false}
  >
    <AudioPlayer.ShuffleToggle
      size="sm"
      label={m.audio_player_shuffle()}
      ><ShuffleIcon /></AudioPlayer.ShuffleToggle
    >
    <AudioPlayer.PreviousButton
      size="sm"
      label={m.audio_player_previous()}
      ><SkipBackIcon /></AudioPlayer.PreviousButton
    >
    {@render playButton()}
    <AudioPlayer.NextButton
      size="sm"
      label={m.audio_player_next()}
      ><SkipForwardIcon /></AudioPlayer.NextButton
    >
    <AudioPlayer.RepeatButton
      size="sm"
      labels={{
        off: m.audio_player_repeat_off(),
        all: m.audio_player_repeat_all(),
        one: m.audio_player_repeat_one(),
      }}
    >
      {#snippet children({ mode })}
        {#if mode === 'one'}
          <Repeat1Icon />
        {:else}
          <RepeatIcon />
        {/if}
      {/snippet}
    </AudioPlayer.RepeatButton>
  </Inline.Root>
{/snippet}

{#snippet progress()}
  <AudioPlayer.Progress
    label={m.audio_player_seek()}
    valueText={(elapsed, duration) =>
      m.audio_player_seek_value({ elapsed, duration })}
  />
{/snippet}

{#snippet volume()}
  <AudioPlayer.Volume
    muteLabel={m.audio_player_mute()}
    label={m.audio_player_volume()}
  >
    {#snippet children({ muted })}
      {#if muted}
        <VolumeXIcon />
      {:else}
        <Volume2Icon />
      {/if}
    {/snippet}
  </AudioPlayer.Volume>
{/snippet}

{#snippet template(args: AudioPlayer.RootProps)}
  <AudioPlayer.Root {...args}>
    <Stack.Root
      as="section"
      gap="md"
      aria-label={m.audio_player_now_playing()}
    >
      {@render track()}
      {@render controls()}
      {@render progress()}
      {@render volume()}
    </Stack.Root>
  </AudioPlayer.Root>
{/snippet}

<Story
  name="Default"
  play={async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: m.common_play() }))
    await expect(
      canvas.getByRole('button', { name: m.common_pause() }),
    ).toBeVisible()

    await userEvent.click(
      canvas.getByRole('button', { name: m.audio_player_next() }),
    )
    await expect(canvas.getByText('Afterimage')).toBeVisible()

    await userEvent.click(
      canvas.getByRole('button', { name: m.audio_player_repeat_off() }),
    )
    await expect(
      canvas.getByRole('button', { name: m.audio_player_repeat_all() }),
    ).toBeVisible()

    const mute = canvas.getByRole('button', { name: m.audio_player_mute() })
    await userEvent.click(mute)
    await expect(mute).toHaveAttribute('aria-pressed', 'true')
  }}
/>

<Story
  name="Shared player"
  parameters={{
    docs: {
      description: {
        story:
          'One player, two `RootProvider`: what one controls, the other shows. An Astro app shares its player between islands this way, and renders `Playback` once.',
      },
    },
  }}
  play={async ({ canvas, userEvent }) => {
    const bar = within(
      canvas.getByRole('region', { name: m.audio_player_bar() }),
    )
    const view = within(
      canvas.getByRole('region', { name: m.audio_player_full_view() }),
    )

    await userEvent.click(bar.getByRole('button', { name: m.common_play() }))
    await expect(
      view.getByRole('button', { name: m.common_pause() }),
    ).toBeVisible()

    await userEvent.click(
      view.getByRole('button', { name: m.audio_player_next() }),
    )
    await expect(bar.getByText('Afterimage')).toBeVisible()
  }}
>
  {#snippet template()}
    {@const player = sharedPlayer()}
    <Stack.Root gap="xl">
      <AudioPlayer.RootProvider value={player}>
        <AudioPlayer.Playback />
        <Stack.Root
          as="section"
          gap="sm"
          aria-labelledby="audio-player-bar"
        >
          <Heading.Root
            id="audio-player-bar"
            size="xs"
            >{m.audio_player_bar()}</Heading.Root
          >
          <Inline.Root
            justify="between"
            wrap={false}
          >
            {@render track()}
            {@render playButton()}
          </Inline.Root>
        </Stack.Root>
      </AudioPlayer.RootProvider>

      <AudioPlayer.RootProvider value={player}>
        <Stack.Root
          as="section"
          gap="md"
          aria-labelledby="audio-player-view"
        >
          <Heading.Root
            id="audio-player-view"
            size="xs"
            >{m.audio_player_full_view()}</Heading.Root
          >
          {@render track()}
          {@render controls()}
          {@render progress()}
        </Stack.Root>
      </AudioPlayer.RootProvider>
    </Stack.Root>
  {/snippet}
</Story>
