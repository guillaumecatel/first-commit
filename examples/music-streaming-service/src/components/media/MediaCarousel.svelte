<script lang="ts">
  import * as Carousel from '@first-commit/svelte/components/carousel'
  import * as Section from '@first-commit/svelte/components/section'
  import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left'
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'

  import type { MediaItem } from '#/lib/home'
  import MediaItemCard from './MediaItemCard.svelte'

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
            <MediaItemCard
              {item}
              eager={index < 6}
            />
          </Carousel.Item>
        {/each}
      </Carousel.ItemGroup>
    </Section.Content>
  </Carousel.Root>
</Section.Root>
