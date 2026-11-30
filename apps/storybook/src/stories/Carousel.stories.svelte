<script
  lang="ts"
  module
>
  import * as Carousel from '@first-commit/components/carousel'
  import { defineMeta } from '@storybook/addon-svelte-csf'
  import { fn } from 'storybook/test'
  import type { ComponentProps } from 'svelte'

  type Args = ComponentProps<typeof Carousel.Root>

  const { Story } = defineMeta({
    title: 'Components/Carousel',
    component: Carousel.Root,
    parameters: {
      docs: {
        description: {
          component:
            'Accessible carousel component for displaying a list of items. Full documentation can be found at https://ark-ui.com/docs/components/carousel',
        },
      },
    },
    args: {
      slideCount: 5,
      allowMouseDrag: false,
      autoSize: false,
      loop: false,
      inViewThreshold: 0.6,
      orientation: 'horizontal',
      onAutoplayStatusChange: fn(),
      onDragStatusChange: fn(),
      onPageChange: fn(),
    },
    argTypes: {},
    render: template,
    tags: ['autodocs'],
  })
</script>

{#snippet template(args: Args)}
  {let images = $state([
    { src: 'https://picsum.photos/seed/1/500/300', alt: 'Nature landscape' },
    { src: 'https://picsum.photos/seed/2/500/300', alt: 'City skyline' },
    { src: 'https://picsum.photos/seed/3/500/300', alt: 'Mountain view' },
    { src: 'https://picsum.photos/seed/4/500/300', alt: 'Ocean sunset' },
    { src: 'https://picsum.photos/seed/5/500/300', alt: 'Forest path' },
  ])}

  <Carousel.Root {...args}>
    <Carousel.Control>
      <Carousel.PrevTrigger> &#8592; </Carousel.PrevTrigger>
      <Carousel.ItemGroup>
        {#each images as image, index}
          <Carousel.Item {index}>
            <img
              src={image.src}
              alt={image.alt}
              width="500"
              height="300"
            >
          </Carousel.Item>
        {/each}
      </Carousel.ItemGroup>
      <Carousel.NextTrigger> &#8594; </Carousel.NextTrigger>
    </Carousel.Control>
    <Carousel.IndicatorGroup>
      {#each images as _, index}
        <Carousel.Indicator {index}> &#8226; </Carousel.Indicator>
      {/each}
    </Carousel.IndicatorGroup>
  </Carousel.Root>
{/snippet}

<Story name="Default" />
