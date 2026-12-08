<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Image from '@first-commit/svelte/components/image'
  import * as Item from '@first-commit/svelte/components/item'
  import * as Text from '@first-commit/svelte/components/text'
  import * as Stack from '@first-commit/svelte/layout/stack'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { player } from '#/lib/app'
  import type { QueueTrack } from '#/lib/queue/types'
  import { m } from '#/messages/messages'
  import { t } from './messages'

  /** The tracks to come; a click on one plays it, from the list. */
  const playFromList = (item: QueueTrack) =>
    player.play(player.tracks, {
      index: player.tracks.indexOf(item),
      source: player.source,
    })
</script>

<Stack.Root
  as="section"
  gap="md"
  aria-labelledby="up-next"
>
  <Heading.Root
    id="up-next"
    level={2}
    size="md"
    >{t('up_next')}</Heading.Root
  >
  {#if player.upNext.length > 0}
    <Stack.Root
      as="ol"
      gap="2xs"
    >
      {#each player.upNext as item (item.id)}
        <Item.Root
          as="li"
          padding="sm"
        >
          <Item.Media>
            <Image.Root
              src={item.thumbnail}
              alt=""
              size="sm"
              loading="lazy"
            />
          </Item.Media>
          <Item.Content>
            <Item.Title>{item.title}</Item.Title>
            <Item.Description>{item.artist}</Item.Description>
          </Item.Content>
          <Item.Actions>
            <Button.Root
              variant="ghost"
              tone="neutral"
              iconOnly
              aria-label={m['examples.music-streaming-app.home.play']({
                title: item.title,
              })}
              onclick={() => playFromList(item)}
            >
              <PlayIcon />
            </Button.Root>
          </Item.Actions>
        </Item.Root>
      {/each}
    </Stack.Root>
  {:else}
    <Text.Root tone="muted">{t('nothing_next')}</Text.Root>
  {/if}
</Stack.Root>
