<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import * as Button from '@first-commit/svelte/components/button'
  import * as Menu from '@first-commit/svelte/components/menu'
  import * as Tooltip from '@first-commit/svelte/components/tooltip'
  import * as Portal from '@first-commit/svelte/utilities/portal'
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis'
  import HeartIcon from '@lucide/svelte/icons/heart'
  import LinkIcon from '@lucide/svelte/icons/link'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'
  import UserRoundIcon from '@lucide/svelte/icons/user-round'

  import { playable } from '#/helpers'
  import { type Collection, collectionItem } from '#/lib/catalog/types'
  import { isSaved, library } from '#/lib/stores/library'
  import { copyLink, toggleInLibrary } from '#/lib/stores/library-actions'
  import { play, player, togglePlaying } from '#/lib/stores/player'
  import { m } from '#/messages/messages'
  import { localizeHref } from '#/messages/runtime'

  /**
   * Actions of an album or a playlist page: play it (from its first track,
   * or pause it while one of its tracks plays), save it in the library,
   * and more.
   */
  interface Props {
    collection: Collection
    /** In the library, as the server rendered it. */
    saved?: boolean
  }

  const { collection, saved: savedOnServer = false }: Props = $props()

  const t = (
    key:
      | 'play'
      | 'pause'
      | 'save'
      | 'unsave'
      | 'more'
      | 'go_to_artist'
      | 'search_curator'
      | 'copy_link',
  ) => m[`examples.music-streaming-app.collection.${key}`]()

  const source = $derived(`${collection.type}/${collection.id}`)
  /** It plays from this collection, or one of its tracks is loaded. */
  const loaded = $derived(
    $player.source === source ||
      collection.tracks.some((track) => track.id === $player.current?.id),
  )
  const playing = $derived(loaded && $player.playing)

  /** The store once handed over by the layout, the server's until then. */
  const saved = $derived(
    $library ? isSaved($library, collection) : savedOnServer,
  )

  const togglePlay = () => {
    const [first, ...rest] = collection.tracks.map(playable)
    if (loaded) togglePlaying()
    else if (first) play(first, rest, source)
  }

  const act = (action: string) => {
    if (action === 'artist') {
      // An album: its artist's page; a playlist: a search for its curator.
      void navigate(
        localizeHref(
          collection.artistId
            ? `/artist/${collection.artistId}`
            : `/search?q=${encodeURIComponent(collection.artist)}`,
        ),
      )
    } else if (action === 'copy') {
      void copyLink()
    }
  }
</script>

<Button.Root
  size="lg"
  onclick={togglePlay}
>
  {#if playing}
    <PauseIcon fill="currentColor" />
    {t('pause')}
  {:else}
    <PlayIcon fill="currentColor" />
    {t('play')}
  {/if}
</Button.Root>

<Tooltip.Root>
  <Tooltip.Trigger>
    {#snippet asChild(props)}
      <Button.Root
        {...props({
          'aria-label': t('save'),
          'aria-pressed': saved,
          onclick: () => toggleInLibrary(collectionItem(collection)),
        })}
        variant={saved ? 'subtle' : 'ghost'}
        tone="neutral"
        size="lg"
        iconOnly
      >
        <HeartIcon fill={saved ? 'currentColor' : 'none'} />
      </Button.Root>
    {/snippet}
  </Tooltip.Trigger>
  <Portal.Root>
    <Tooltip.Positioner>
      <Tooltip.Content>
        <Tooltip.Arrow>
          <Tooltip.ArrowTip />
        </Tooltip.Arrow>
        {saved ? t('unsave') : t('save')}
      </Tooltip.Content>
    </Tooltip.Positioner>
  </Portal.Root>
</Tooltip.Root>

<Menu.Root onSelect={(details) => act(details.value)}>
  <Menu.Trigger>
    {#snippet asChild(props)}
      <Button.Root
        {...props({ 'aria-label': t('more') })}
        variant="ghost"
        tone="neutral"
        size="lg"
        iconOnly
      >
        <EllipsisIcon />
      </Button.Root>
    {/snippet}
  </Menu.Trigger>
  <Portal.Root>
    <Menu.Positioner>
      <Menu.Content>
        <Menu.Item value="artist">
          <UserRoundIcon />
          {collection.type === 'album'
            ? t('go_to_artist')
            : t('search_curator')}
        </Menu.Item>
        <Menu.Separator />
        <Menu.Item value="copy">
          <LinkIcon />
          {t('copy_link')}
        </Menu.Item>
      </Menu.Content>
    </Menu.Positioner>
  </Portal.Root>
</Menu.Root>
