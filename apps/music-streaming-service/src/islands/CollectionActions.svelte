<script lang="ts">
  import { navigate } from 'astro:transitions/client'
  import * as Button from '@first-commit/components/button'
  import * as Menu from '@first-commit/components/menu'
  import * as AudioPlayer from '@first-commit/components/patterns/audio-player'
  import * as Portal from '@first-commit/components/portal'
  import * as Tooltip from '@first-commit/components/tooltip'
  import EllipsisIcon from '@lucide/svelte/icons/ellipsis'
  import LinkIcon from '@lucide/svelte/icons/link'
  import ListPlusIcon from '@lucide/svelte/icons/list-plus'
  import UserRoundIcon from '@lucide/svelte/icons/user-round'

  import HeartIcon from '../components/HeartIcon.svelte'
  import * as Player from '../components/player'
  import { collectionHref, findCollection } from '../data/catalog'
  import { library, player, ui } from '../lib/app'

  /** Play, save and more actions of an album or a playlist page. */
  interface Props {
    id: string
  }

  let { id }: Props = $props()

  const collection = $derived(findCollection(id))
  const saved = $derived(library.saved.has(id))

  $effect(() => library.restore())

  function save() {
    library.toggleSaved(id)
    ui.announce(
      library.saved.has(id)
        ? 'Saved to your library'
        : 'Removed from your library',
    )
  }

  function act(action: string) {
    if (!collection) return
    if (action === 'queue') {
      player.enqueue(...collection.tracks)
      ui.announce(`${collection.tracks.length} tracks added to the queue`)
    } else if (action === 'artist') {
      void navigate(`/search?q=${encodeURIComponent(collection.artist)}`)
    } else if (action === 'copy') {
      navigator.clipboard
        ?.writeText(new URL(collectionHref(id), location.origin).href)
        .then(() => ui.announce('Link copied'))
        .catch(() => ui.announce('The link could not be copied'))
    }
  }
</script>

<!-- The parts of the player read the app's player. -->
<AudioPlayer.RootProvider value={player}>
  {#if collection}
    <Player.PlayButton
      tracks={collection.tracks}
      source={collection.id}
      label="Play"
      pauseLabel="Pause"
      size="lg"
      text
    />
    <Tooltip.Root>
      <Tooltip.Trigger>
        {#snippet asChild(props)}
          <Button.Root
            {...props({
              'aria-label': 'Save to your library',
              'aria-pressed': saved,
              onclick: save,
            })}
            variant={saved ? 'subtle' : 'ghost'}
            tone="neutral"
            size="lg"
            iconOnly
          >
            <HeartIcon on={saved} />
          </Button.Root>
        {/snippet}
      </Tooltip.Trigger>
      <Portal.Root>
        <Tooltip.Positioner>
          <Tooltip.Content>
            <Tooltip.Arrow>
              <Tooltip.ArrowTip />
            </Tooltip.Arrow>
            {saved ? 'Remove from your library' : 'Save to your library'}
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Portal.Root>
    </Tooltip.Root>
    <Menu.Root onSelect={(details) => act(details.value)}>
      <Menu.Trigger>
        {#snippet asChild(props)}
          <Button.Root
            {...props({ 'aria-label': 'More options' })}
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
            <Menu.Item value="queue"><ListPlusIcon />Add to queue</Menu.Item>
            <Menu.Item value="artist"
              ><UserRoundIcon />{collection.type === 'album'
                ? 'Go to artist'
                : 'Search the curator'}</Menu.Item
            >
            <Menu.Separator />
            <Menu.Item value="copy"><LinkIcon />Copy link</Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Portal.Root>
    </Menu.Root>
  {/if}
</AudioPlayer.RootProvider>
