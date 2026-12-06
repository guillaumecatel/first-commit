<script lang="ts">
  import * as Button from '@first-commit/components/button'
  import * as Container from '@first-commit/components/container'
  import * as Grid from '@first-commit/components/grid'
  import * as Heading from '@first-commit/components/heading'
  import * as Inline from '@first-commit/components/inline'
  import * as Link from '@first-commit/components/link'
  import * as AudioPlayer from '@first-commit/components/patterns/audio-player'
  import * as Stack from '@first-commit/components/stack'
  import * as Text from '@first-commit/components/text'
  import { untrack } from 'svelte'

  import Cover from '../components/Cover.svelte'
  import HeartIcon from '../components/HeartIcon.svelte'
  import * as Player from '../components/player'
  import {
    APP,
    collectionHref,
    findCollection,
    findTrack,
    trackHref,
  } from '../data/catalog'
  import { library, player, ui } from '../lib/app'

  /**
   * Page of a track. When it is the track playing, it is the player in full:
   * the cover in large, the controls, then what plays next; it follows the
   * player to the next track. Otherwise, it plays the track from its album,
   * and lists what follows it there.
   */
  interface Props {
    id: string
  }

  let { id }: Props = $props()

  // The page follows the player: it shows the track loaded once it leaves the
  // one the page showed. A plain variable, read and written by the effect.
  let shownId = $state(untrack(() => id))
  let seen = untrack(() => player.current?.id)

  $effect(() => {
    const now = player.current?.id
    if (now && seen === shownId && now !== shownId) {
      shownId = now
      const next = findTrack(now)
      // The address follows too; the client router keeps its history state.
      history.replaceState(history.state, '', trackHref(now))
      if (next) document.title = `${next.title} · ${APP.name}`
    }
    seen = now
  })

  $effect(() => library.restore())

  const track = $derived(findTrack(shownId))
  const album = $derived(findCollection(track?.album ?? ''))
  const current = $derived(player.current?.id === shownId)
  const liked = $derived(track ? library.liked.has(track.id) : false)
  const index = $derived(
    album?.tracks.findIndex((item) => item.id === shownId) ?? -1,
  )
  /** What follows the track on its album, when it is not the one playing. */
  const following = $derived(album?.tracks.slice(index + 1) ?? [])

  function like() {
    if (!track) return
    library.toggleLiked(track.id)
    ui.announce(
      library.liked.has(track.id)
        ? `${track.title} saved to your liked tracks`
        : `${track.title} removed from your liked tracks`,
    )
  }
</script>

<!-- The parts of the player read the app's player. -->
<AudioPlayer.RootProvider value={player}>
  {#if track && album}
    <Grid.Root
      columns={{ base: 1, lg: 2 }}
      gap="2xl"
    >
      <!-- The cover follows the height of the screen, so the controls under it
         stay in view. -->
      <Container.Root
        gutter={false}
        style="max-width: min(var(--ds-layout-width-lg), 50dvh)"
      >
        <Stack.Root gap="lg">
          <Cover
            collection={album}
            labelled
            loading="eager"
          />
          <Inline.Root
            justify="between"
            wrap={false}
          >
            <Stack.Root gap="none">
              <Heading.Root
                level={1}
                size="lg"
                >{track.title}</Heading.Root
              >
              <Text.Root
                variant="body-md"
                tone="muted"
                >{track.artist} ·
                <Link.Root
                  href={collectionHref(album.id)}
                  underline="hover"
                  >{album.title}</Link.Root
                ></Text.Root
              >
            </Stack.Root>
            <Button.Root
              variant="ghost"
              tone="neutral"
              iconOnly
              aria-label="Save {track.title}"
              aria-pressed={liked}
              onclick={like}
            >
              <HeartIcon on={liked} />
            </Button.Root>
          </Inline.Root>
          {#if current}
            <Player.Progress />
            <Inline.Root
              gap="sm"
              justify="center"
              wrap={false}
            >
              <Player.ShuffleToggle />
              <Player.PreviousButton />
              <Player.PlayButton
                pauseLabel="Pause"
                size="lg"
              />
              <Player.NextButton />
              <Player.RepeatButton />
            </Inline.Root>
            <Player.Volume />
          {:else}
            <Inline.Root justify="center">
              <Player.PlayButton
                tracks={album.tracks}
                {index}
                source={album.id}
                text
                size="lg"
              />
            </Inline.Root>
          {/if}
        </Stack.Root>
      </Container.Root>

      <Stack.Root
        as="aside"
        gap="lg"
        aria-label="Up next"
      >
        {#if current}
          <Player.UpNext
            prefix="track"
            level={2}
          />
        {:else}
          <Stack.Root
            as="section"
            gap="xs"
            aria-labelledby="track-album"
          >
            <Heading.Root
              id="track-album"
              level={2}
              size="xs"
              >Next on {album.title}</Heading.Root
            >
            {#if following.length === 0}
              <Text.Root
                variant="body-sm"
                tone="muted"
                >The last track of the album.</Text.Root
              >
            {:else}
              <Stack.Root
                as="ol"
                gap="none"
              >
                {#each following as item (item.id)}
                  <Player.TrackItem track={item}>
                    {#snippet actions()}
                      <Player.PlayButton
                        tracks={album.tracks}
                        index={album.tracks.indexOf(item)}
                        source={album.id}
                        label="Play {item.title}"
                        variant="ghost"
                        tone="neutral"
                        size="sm"
                      />
                    {/snippet}
                  </Player.TrackItem>
                {/each}
              </Stack.Root>
            {/if}
          </Stack.Root>
        {/if}
      </Stack.Root>
    </Grid.Root>
  {/if}
</AudioPlayer.RootProvider>
