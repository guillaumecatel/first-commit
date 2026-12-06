<script lang="ts">
  import * as Carousel from '@first-commit/components/carousel'
  import * as Heading from '@first-commit/components/heading'
  import * as Inline from '@first-commit/components/inline'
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
  }

  let { title, headingId, ids, eager = false }: Props = $props()

  let root = $state<HTMLElement | null>(null)
  let perPage = $state(1)

  $effect(() => {
    const group = root?.querySelector<HTMLElement>('[data-part="item-group"]')
    const item = group?.querySelector<HTMLElement>('[data-part="item"]')
    if (!group || !item) return
    const measure = () => {
      const gap = Number.parseFloat(getComputedStyle(group).columnGap) || 0
      const fit = (group.clientWidth + gap) / (item.offsetWidth + gap)
      perPage = Math.max(1, Math.floor(fit))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(group)
    return () => observer.disconnect()
  })
</script>

<Carousel.Root
  bind:ref={root}
  layout="cards"
  autoSize
  slideCount={ids.length}
  slidesPerPage={perPage}
  spacing="var(--ds-space-lg)"
  aria-labelledby={headingId}
>
  <Inline.Root
    justify="between"
    wrap={false}
  >
    <Heading.Root
      id={headingId}
      size="md"
      >{title}</Heading.Root
    >
    <Inline.Root
      gap="2xs"
      wrap={false}
    >
      <Carousel.PrevTrigger><ChevronLeftIcon /></Carousel.PrevTrigger>
      <Carousel.NextTrigger><ChevronRightIcon /></Carousel.NextTrigger>
    </Inline.Root>
  </Inline.Root>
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
</Carousel.Root>
