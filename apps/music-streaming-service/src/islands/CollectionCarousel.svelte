<script lang="ts">
  import * as Carousel from '@first-commit/svelte/components/carousel'
  import * as Section from '@first-commit/svelte/components/section'
  import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left'
  import ChevronRightIcon from '@lucide/svelte/icons/chevron-right'

  import CollectionCard from './CollectionCard.svelte'

  /**
   * A row of album or playlist cards, with its heading and the buttons that
   * page through it. The cards have a fixed width, so the server renders the
   * row as it shows; the number of cards per page is measured once in the
   * browser, to page through them.
   */
  interface Props {
    title: string
    /** Id of the heading, which names the carousel. */
    headingId: string
    ids: readonly string[]
    /** Loads the covers with the page (a row in the first screen). */
    eager?: boolean
    /** Inline style of the section (its view transition). */
    style?: string
  }

  let { title, headingId, ids, eager = false, style }: Props = $props()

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
      const fit = (width + gap) / (item.offsetWidth + gap)
      perPage = Math.max(1, Math.floor(fit))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(group)
    return () => observer.disconnect()
  })
</script>

<!-- The carousel is the region named by the title: the section is a plain
     element, and its header sits in the carousel, so its buttons reach it. -->
<Section.Root
  as="div"
  {style}
>
  <Carousel.Root
    bind:ref={root}
    layout="cards"
    autoSize
    slideCount={ids.length}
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
        {#each ids as id, index (id)}
          <Carousel.Item {index}>
            <CollectionCard
              {id}
              as="article"
              {eager}
            />
          </Carousel.Item>
        {/each}
      </Carousel.ItemGroup>
    </Section.Content>
  </Carousel.Root>
</Section.Root>
