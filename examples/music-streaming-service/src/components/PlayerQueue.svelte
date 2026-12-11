<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Drawer from '@first-commit/svelte/components/drawer'
  import * as Image from '@first-commit/svelte/components/image'
  import * as Item from '@first-commit/svelte/components/item'
  import * as Section from '@first-commit/svelte/components/section'
  import * as Text from '@first-commit/svelte/components/text'
  import PlayIcon from '@lucide/svelte/icons/play'
  import XIcon from '@lucide/svelte/icons/x'

  import { player, skipTo, type Track } from '#/lib/stores/player'
  import { m } from '#/messages/messages'

  import Hint from './Hint.svelte'

  /**
   * The queue, in a drawer at the end of the screen: the track playing, then
   * what plays next. Playing a track of the queue skips those before it.
   * Its trigger sits in the player bar, which renders it for two layouts:
   * so it opens it through `open`.
   */
  interface Props {
    /** Opened (bindable). */
    open?: boolean
  }

  let { open = $bindable(false) }: Props = $props()

  const t = (
    key: 'queue' | 'now_playing' | 'up_next' | 'nothing_next' | 'close_queue',
  ) => m[`examples.music-streaming-app.player.${key}`]()

  const uid = $props.id()
</script>

{#snippet track(item: Track)}
  <Item.Media>
    <Image.Root
      src={item.cover}
      alt=""
      size="sm"
      shape="rounded"
    />
  </Item.Media>
  <Item.Content>
    <Item.Title>{item.title}</Item.Title>
    <Item.Description>{item.description}</Item.Description>
  </Item.Content>
{/snippet}

<!-- No portal: the player bar is kept from page to page, while the client
     router swaps the body a portal would render into. -->
<Drawer.Root
  bind:open
  swipeDirection="end"
>
  <Drawer.Backdrop />
  <Drawer.Positioner>
    <Drawer.Content>
      <Drawer.Title>{t('queue')}</Drawer.Title>

      {#if $player.current}
        <Section.Root aria-labelledby="{uid}-now">
          <Section.Header>
            <Section.Title
              id="{uid}-now"
              as="h3"
              size="xs"
            >
              {t('now_playing')}
            </Section.Title>
          </Section.Header>
          <Section.Content as="ul">
            <Item.Root
              as="li"
              padding="sm"
              current
            >
              {@render track($player.current)}
            </Item.Root>
          </Section.Content>
        </Section.Root>
      {/if}

      <Section.Root aria-labelledby="{uid}-next">
        <Section.Header>
          <Section.Title
            id="{uid}-next"
            as="h3"
            size="xs"
          >
            {t('up_next')}
          </Section.Title>
        </Section.Header>
        {#if $player.queue.length > 0}
          <Section.Content as="ol">
            {#each $player.queue as item, index (item.id)}
              <Item.Root
                as="li"
                padding="sm"
              >
                {@render track(item)}
                <Item.Actions>
                  <Button.Root
                    variant="ghost"
                    tone="neutral"
                    size="sm"
                    iconOnly
                    aria-label={m['examples.music-streaming-app.home.play']({
                      title: item.title,
                    })}
                    onclick={() => skipTo(index)}
                  >
                    <PlayIcon fill="currentColor" />
                  </Button.Root>
                </Item.Actions>
              </Item.Root>
            {/each}
          </Section.Content>
        {:else}
          <Section.Content>
            <Text.Root tone="muted">{t('nothing_next')}</Text.Root>
          </Section.Content>
        {/if}
      </Section.Root>

      <Hint label={t('close_queue')}>
        {#snippet children(props)}
          <Drawer.CloseTrigger {...props({ 'aria-label': t('close_queue') })}>
            <XIcon />
          </Drawer.CloseTrigger>
        {/snippet}
      </Hint>
    </Drawer.Content>
  </Drawer.Positioner>
</Drawer.Root>
