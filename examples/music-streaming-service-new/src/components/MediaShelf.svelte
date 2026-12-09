<script lang="ts">
  import * as Carousel from '@first-commit/svelte/components/carousel'
  import * as Heading from '@first-commit/svelte/components/heading'
  import * as Section from '@first-commit/svelte/components/section'
  import { ChevronLeftIcon, ChevronRightIcon } from '@lucide/svelte'

  import MediaCard from './MediaCard.svelte'

  interface Props {
    title: string
    items: {
      id: string
      title: string
      description: string
      type: 'album' | 'playlist' | 'track'
    }[]
  }

  const { title, items }: Props = $props()

  const headingId = $props.id()
</script>

<Section.Root>
  <Carousel.Root
    layout="cards"
    autoSize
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
        <Carousel.PrevTrigger>
          <ChevronLeftIcon />
        </Carousel.PrevTrigger>
        <Carousel.NextTrigger>
          <ChevronRightIcon />
        </Carousel.NextTrigger>
      </Section.Actions>
    </Section.Header>

    <Section.Content
      bleed
      fade
    >
      <Carousel.ItemGroup>
        {#each items as item, index (item.title)}
          <Carousel.Item {index}>
            <MediaCard
              id={item.id}
              title={item.title}
              description={item.description}
              type={item.type}
            />
          </Carousel.Item>
        {/each}
      </Carousel.ItemGroup>
    </Section.Content>
  </Carousel.Root>
</Section.Root>
