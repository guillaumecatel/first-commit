<script lang="ts">
  import * as Button from '@first-commit/svelte/components/button'
  import * as Carousel from '@first-commit/svelte/components/carousel'
  import * as Image from '@first-commit/svelte/components/image'
  import * as Link from '@first-commit/svelte/components/link'
  import * as MediaCard from '@first-commit/svelte/components/media-card'
  import * as Section from '@first-commit/svelte/components/section'
  import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left'
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'
  import PauseIcon from '@lucide/svelte/icons/pause'
  import PlayIcon from '@lucide/svelte/icons/play'

  import { player } from '#/lib/app'
  import type { MediaItem } from '#/lib/home'
  import { toggleSource } from '#/lib/queue/client'
  import { m } from '#/messages/messages'

  /**
   * A row of cards (albums, playlists, tracks) under a heading, with the buttons that page through
   * it. The server renders the row as it shows; the number of cards per page
   * is measured in the browser.
   */
  interface Props {
    title: string
    /** Id of the heading, which names the carousel. */
    headingId: string
    items: readonly MediaItem[]
  }

  let { title, headingId, items }: Props = $props()

  let root = $state<HTMLElement | null>(null)
  let perPage = $state(1)

  $effect(() => {
    const group = root?.querySelector<HTMLElement>('[data-part="item-group"]')
    const item = group?.querySelector<HTMLElement>('[data-part="item"]')
    if (!group || !item) return
    const measure = () => {
      const style = getComputedStyle(group)
      const gap = Number.parseFloat(style.columnGap) || 0
      // The row is padded by the gutters it bleeds into: count the cards
      // that fit between them.
      const width =
        group.clientWidth -
        Number.parseFloat(style.paddingLeft) -
        Number.parseFloat(style.paddingRight)
      perPage = Math.max(
        1,
        Math.floor((width + gap) / (item.offsetWidth + gap)),
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(group)
    return () => observer.disconnect()
  })
</script>

<!-- The carousel is the region named by the title; its header sits inside,
     so the buttons reach it. -->
<Section.Root as="div">
  <Carousel.Root
    bind:ref={root}
    layout="cards"
    autoSize
    slideCount={items.length}
    slidesPerPage={perPage}
    spacing="var(--ds-space-lg)"
    aria-labelledby={headingId}
  >
    <Section.Header>
      <Section.Title id={headingId}>{title}</Section.Title>
      <Section.Actions>
        <Carousel.PrevTrigger><ChevronLeftIcon /></Carousel.PrevTrigger>
        <Carousel.NextTrigger><ChevronRightIcon /></Carousel.NextTrigger>
      </Section.Actions>
    </Section.Header>
    <!-- The row runs into the gutters of the page and fades out over them. -->
    <Section.Content
      bleed
      fade
    >
      <Carousel.ItemGroup>
        {#each items as item, index (item.id)}
          <Carousel.Item {index}>
            <MediaCard.Root as="article">
              {#if item.image}
                <MediaCard.Media>
                  <Image.Root
                    src={item.image}
                    alt=""
                    ratio="square"
                    loading={index < 6 ? 'eager' : 'lazy'}
                    bordered
                  />
                  <!-- Above the link that covers the card: plays the album,
                       the playlist or the mix, or pauses it. -->
                  {@const playing = player.isPlayingSource(item.id)}
                  <MediaCard.Action>
                    <Button.Root
                      iconOnly
                      aria-label={m[
                        `examples.music-streaming-app.home.${playing ? 'pause' : 'play'}`
                      ]({
                        title: item.title,
                      })}
                      onclick={() => toggleSource(item.id, item.queue)}
                    >
                      {#if playing}
                        <PauseIcon fill="currentColor" />
                      {:else}
                        <PlayIcon fill="currentColor" />
                      {/if}
                    </Button.Root>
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
          </Carousel.Item>
        {/each}
      </Carousel.ItemGroup>
    </Section.Content>
  </Carousel.Root>
</Section.Root>
