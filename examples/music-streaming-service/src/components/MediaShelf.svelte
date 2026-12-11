<script lang="ts">
  import * as Carousel from '@first-commit/svelte/components/carousel'
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Section from '@first-commit/svelte/components/section'
  import { ChevronLeftIcon, ChevronRightIcon } from '@lucide/svelte'

  import type { CollectionSummary } from '#/lib/catalog/types'
  import { uniqueId } from '#/lib/unique-id'
  import { m } from '#/messages/messages'

  import Hint from './Hint.svelte'
  import MediaCard from './MediaCard.svelte'

  interface Props {
    title: string
    items: CollectionSummary[]
  }

  const { title, items }: Props = $props()

  // Page-unique: the home's shelves are server islands (see `uniqueId`).
  const headingId = uniqueId('shelf')
  const carouselId = uniqueId('carousel')

  const t = (key: 'previous' | 'next') =>
    m[`examples.music-streaming-app.shelf.${key}`]()
</script>

<Section.Root>
  <Carousel.Root
    layout="cards"
    autoSize
    id={carouselId}
    slideCount={items.length}
    spacing="var(--ds-space-lg)"
    aria-labelledby={headingId}
  >
    <Section.Header>
      <Section.Title as="div">
        <Heading.Root
          id={headingId}
          size="md"
        >
          {title}
        </Heading.Root>
      </Section.Title>
      <Section.Actions>
        <Hint label={t('previous')}>
          {#snippet children(props)}
            <Carousel.PrevTrigger {...props({ 'aria-label': t('previous') })}>
              <ChevronLeftIcon />
            </Carousel.PrevTrigger>
          {/snippet}
        </Hint>
        <Hint label={t('next')}>
          {#snippet children(props)}
            <Carousel.NextTrigger {...props({ 'aria-label': t('next') })}>
              <ChevronRightIcon />
            </Carousel.NextTrigger>
          {/snippet}
        </Hint>
      </Section.Actions>
    </Section.Header>

    <Section.Content
      bleed
      fade
    >
      <Carousel.ItemGroup>
        {#each items as item, index (`${item.type}-${item.id}`)}
          <Carousel.Item {index}>
            <MediaCard {...item} />
          </Carousel.Item>
        {/each}
      </Carousel.ItemGroup>
    </Section.Content>
  </Carousel.Root>
</Section.Root>
