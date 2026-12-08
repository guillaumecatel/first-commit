<script lang="ts">
  import * as Image from '@first-commit/svelte/components/image'
  import * as Item from '@first-commit/svelte/components/item'

  import type { QueueTrack } from '#/lib/queue/types'

  /** The cover, the title and the artist of a track. */
  interface Props {
    track: QueueTrack
  }

  let { track }: Props = $props()
</script>

<Item.Root>
  <Item.Media>
    <Image.Root
      src={track.thumbnail}
      alt=""
      size="md"
      bordered
    />
  </Item.Media>
  <Item.Content>
    <Item.Title>{track.title}</Item.Title>
    <Item.Description>{track.artist}</Item.Description>
  </Item.Content>
</Item.Root>
