<script lang="ts">
  import * as Image from '@first-commit/svelte/components/image'
  import * as Link from '@first-commit/svelte/components/link'
  import * as MediaCard from '@first-commit/svelte/components/media-card'

  import type { MediaItem } from '#/lib/home'
  import SourcePlayButton from './SourcePlayButton.svelte'

  /**
   * The card of an album, a playlist or a mix: its cover with its play
   * button, its title, which links to its page, and its details.
   */
  interface Props {
    item: MediaItem
    /** Loads the cover at once (the cards in view at first). */
    eager?: boolean
  }

  let { item, eager = false }: Props = $props()
</script>

<MediaCard.Root as="article">
  {#if item.image}
    <MediaCard.Media>
      <Image.Root
        src={item.image}
        alt=""
        ratio="square"
        loading={eager ? 'eager' : 'lazy'}
        bordered
      />
      <!-- Above the link that covers the card. -->
      <MediaCard.Action>
        <SourcePlayButton
          source={item.id}
          queue={item.queue}
          title={item.title}
        />
      </MediaCard.Action>
    </MediaCard.Media>
  {/if}
  <MediaCard.Content>
    <!-- The link covers the whole card (`overlay`). -->
    <MediaCard.Title>
      <Link.Root
        href={item.href}
        underline="hover"
        overlay
        >{item.title}</Link.Root
      >
    </MediaCard.Title>
    {#if item.subtitle}
      <MediaCard.Description>{item.subtitle}</MediaCard.Description>
    {/if}
    {#if item.details}
      <MediaCard.Description>{item.details}</MediaCard.Description>
    {/if}
  </MediaCard.Content>
</MediaCard.Root>
